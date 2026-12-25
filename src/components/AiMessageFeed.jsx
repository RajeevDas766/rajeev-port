import { useEffect, useRef } from 'react';
import Icon from './ui/Icon';

export default function AiMessageFeed({ messages, pending = false, className = '', onJump }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, pending]);

  return (
    <div
      ref={containerRef}
      role="log"
      aria-live="polite"
      aria-label="Conversation with Portfolio Assistant"
      className={className}
    >
      {messages.map((msg) => {
        const isUser = msg.sender === 'user';
        const isError = Boolean(msg.isError);
        return (
          <div
            key={msg.id}
            className={
              isUser
                ? 'rounded bg-light-primary text-light-on-primary p-gutter-md self-end max-w-[85%] animate-fade-up'
                : isError
                  ? 'rounded bg-light-error-container border border-light-error text-light-on-error-container p-gutter-md flex flex-col gap-gutter-xs animate-fade-up'
                  : 'rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm animate-fade-up'
            }
          >
            <span
              className={
                isUser
                  ? 'font-label text-label-sm opacity-80 block mb-1'
                  : isError
                    ? 'font-label text-label-sm text-light-error block'
                    : 'font-label text-label-sm text-light-primary block'
              }
            >
              {isUser ? 'YOU' : isError ? 'CONNECTION ERROR' : 'ASSISTANT'}
            </span>
            <p className="font-body text-body-md">{msg.text}</p>
            {msg.jump && msg.jumpLabel && (
              <a
                href={msg.jump}
                onClick={() => onJump?.(msg.jump)}
                className="inline-flex items-center gap-1 self-start px-2.5 py-1 rounded bg-light-surface-container-low border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>{msg.jumpLabel}</span>
                <Icon name="arrow_forward" size="sm" />
              </a>
            )}
          </div>
        );
      })}

      {pending && (
        <div className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 inline-flex items-center gap-gutter-sm self-start text-light-on-surface-variant">
          <span
            className="inline-block w-3.5 h-3.5 rounded-full border-2 border-light-primary border-t-transparent spin-loader"
            aria-hidden="true"
          />
          <span className="font-label text-label-sm">Looking up portfolio details…</span>
        </div>
      )}
    </div>
  );
}
