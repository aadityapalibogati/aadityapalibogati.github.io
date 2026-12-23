import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { SiteProvider } from './context/SiteContext';
import { CartProvider } from './context/CartContext';
import { AccountProvider } from './context/AccountContext';
import { ToastProvider } from './context/ToastContext';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SiteProvider>
        <CartProvider>
          <AccountProvider>
            <ToastProvider>
              <App />
            </ToastProvider>
          </AccountProvider>
        </CartProvider>
      </SiteProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
