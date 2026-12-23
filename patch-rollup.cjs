/**
 * ---------------------------------------------------------------------------
 *  patch-rollup.cjs  —  automatic post-install compatibility patch
 * ---------------------------------------------------------------------------
 *  Some managed Windows environments (AppLocker / Application Control /
 *  "block executables in user folders" policies) refuse to load native
 *  `.node` binaries, which makes Vite/Rollup fail with:
 *
 *    Error: An Application Control policy has blocked this file.
 *    ...\rollup.win32-x64-msvc.node
 *
 *  This script rewrites `rollup/dist/native.js` so it falls back to Rollup's
 *  official WebAssembly build (`@rollup/wasm-node`) whenever the native
 *  binding cannot be loaded. Nothing else is modified, and on machines where
 *  the native binding loads normally the WASM build is never touched.
 *
 *  It runs automatically after every `npm install` (see package.json).
 * ---------------------------------------------------------------------------
 */
const fs = require('node:fs');
const path = require('node:path');

const target = path.join(__dirname, '..', 'node_modules', 'rollup', 'dist', 'native.js');
const MARKER = 'WASM_FALLBACK_PATCH';

if (!fs.existsSync(target)) {
  console.log('[patch-rollup] rollup not installed yet — skipped.');
  process.exit(0);
}

const source = fs.readFileSync(target, 'utf8');

if (source.includes(MARKER)) {
  console.log('[patch-rollup] already patched.');
  process.exit(0);
}

const ORIGINAL =
  /const nativeModule = requireWithFriendlyError\(\s*existsSync\(path\.join\(__dirname, localName\)\)\s*\?\s*localName\s*:\s*`@rollup\/rollup-\$\{packageBase\}`\s*\);/;

if (!ORIGINAL.test(source)) {
  console.log('[patch-rollup] unexpected rollup layout — skipped.');
  process.exit(0);
}

const replacement = `/* ${MARKER} */
const nativeModule = (() => {
	try {
		return requireWithFriendlyError(
			existsSync(path.join(__dirname, localName)) ? localName : \`@rollup/rollup-\${packageBase}\`
		);
	} catch (error) {
		// Native binding unavailable (missing runtime, or blocked by OS policy).
		// Use Rollup's official WebAssembly build instead.
		return require('@rollup/wasm-node/dist/native.js');
	}
})();`;

fs.writeFileSync(target, source.replace(ORIGINAL, replacement), 'utf8');
console.log('[patch-rollup] rollup will fall back to @rollup/wasm-node when native bindings fail.');
