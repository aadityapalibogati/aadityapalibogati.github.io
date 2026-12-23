import React from 'react';
import { Trash2, CheckCircle2, Mail, MessageCircle, Inbox as InboxIcon } from 'lucide-react';
import { PanelTitle, EmptyState } from './ui';
import { useSite } from '../context/SiteContext';
import { cn, normalizePhone } from '../lib/utils';

export default function InboxPanel() {
  const { messages, deleteMessage, updateMessage } = useSite();

  const markRead = (m) => updateMessage(m.id, { status: 'read' });

  const readAll = () => {
    messages.filter((m) => m.status === 'new').forEach(markRead);
  };

  return (
    <div>
      <PanelTitle
        title="Customer Messages"
        subtitle="Enquiries sent through the contact form on the website."
        action={
          messages.some((m) => m.status === 'new') ? (
            <button type="button" className="btn-ghost !text-xs" onClick={readAll}>
              <CheckCircle2 className="h-4 w-4" /> Mark all read
            </button>
          ) : null
        }
      />

      {messages.length === 0 ? (
        <EmptyState
          title="No messages yet"
          text="Messages from the Contact section will appear here with the sender's name, phone and subject."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {messages.map((m) => (
            <article
              key={m.id}
              className={cn(
                'rounded-3xl bg-white p-5 shadow-soft ring-1 transition',
                m.status === 'new' ? 'ring-2 ring-caramel/40' : 'ring-espresso-950/5',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-espresso-950 font-display font-bold text-gold-light">
                    {m.name?.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <p className="font-semibold text-espresso-950">{m.name}</p>
                    <p className="text-xs text-espresso-950/50">{m.phone}</p>
                  </div>
                </div>
                {m.status === 'new' && (
                  <span className="rounded-full bg-caramel px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                    New
                  </span>
                )}
              </div>

              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-caramel-dark">
                {m.subject}
              </p>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-espresso-950/70">
                {m.message}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-espresso-950/8 pt-3">
                <span className="text-xs text-espresso-950/45">
                  {new Date(m.at).toLocaleString()}
                </span>
                <div className="flex gap-2">
                  <a
                    href={`tel:${normalizePhone(m.phone)}`}
                    className="btn btn-ghost !px-3 !py-1.5 !text-xs"
                  >
                    <Mail className="h-3.5 w-3.5" /> Call
                  </a>
                  <a
                    href={`https://wa.me/${normalizePhone(m.phone)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost !px-3 !py-1.5 !text-xs"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Reply
                  </a>
                  <button
                    type="button"
                    onClick={() => deleteMessage(m.id)}
                    aria-label="Delete message"
                    className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {messages.length === 0 && (
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-espresso-950/45">
          <InboxIcon className="h-3.5 w-3.5" /> Nothing to triage right now.
        </div>
      )}
    </div>
  );
}
