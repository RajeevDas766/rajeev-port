import { useEffect, useRef } from 'react';
import { DRAWER_AI_CHIPS } from '../data/portfolioData';
import useAiConversation from '../hooks/useAiConversation';
import AiMessageFeed from './AiMessageFeed';
import AiQuickChips from './ui/AiQuickChips';
import Button from './ui/Button';
import Icon from './ui/Icon';

const INITIAL_DRAWER_TEXT =
  'Ask about Rajeev’s MERN stack skills, shipped projects, education, or jump directly to any section.';

export default function AiCopilotDrawer({ isOpen, onOpen, onClose }) {
  const { messages, input, setInput, pending, sendMessage, handleSubmit } =
    useAiConversation(INITIAL_DRAWER_TEXT, 'drawer');
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  return (
    <>
      {!isOpen && (
        <Button
          id="ai-fab"
          variant="accent"
          size="md"
          iconLeft="smart_toy"
          onClick={onOpen}
          aria-label="Open Portfolio Assistant"
          className="fixed bottom-4 right-4 z-40 border-2 border-light-on-surface offset-frame px-3.5 py-2.5"
        >
          <span className="hidden sm:inline">Ask Assistant</span>
          <span className="sm:hidden">Ask</span>
        </Button>
      )}

      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-light-on-surface/25 transition-opacity duration-surface-enter"
        />
      )}

      <aside
        id="ai-copilot-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio Assistant"
        aria-hidden={!isOpen}
        hidden={!isOpen}
        className={`fixed top-0 right-0 z-50 w-full max-w-md h-screen h-[100dvh] bg-light-surface-container-lowest border-l-2 border-light-on-surface flex flex-col justify-between transition-transform duration-surface-enter ease-surface-enter ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant bg-light-surface-container-low shrink-0">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-secondary text-light-on-secondary shrink-0">
              <Icon name="smart_toy" size="md" />
            </span>
            <div>
              <h2 className="font-title text-title-md text-light-on-surface">
                Portfolio Assistant
              </h2>
              <span className="font-label text-label-sm text-light-primary">
                Grounded in portfolio API
              </span>
            </div>
          </div>
          <Button
            ref={closeBtnRef}
            id="close-ai-drawer"
            variant="icon"
            size="icon"
            iconLeft="close"
            onClick={onClose}
            aria-label="Close Portfolio Assistant"
          />
        </header>

        <AiMessageFeed
          messages={messages}
          pending={pending}
          onJump={onClose}
          className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md"
        />

        <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-md shrink-0">
          <AiQuickChips
            chips={DRAWER_AI_CHIPS}
            onSelect={(chip) => sendMessage(chip.prompt, chip.jump, true)}
          />

          <form onSubmit={handleSubmit} className="flex items-center gap-gutter-sm">
            <label htmlFor="ai-input" className="sr-only">
              Ask the Portfolio Assistant
            </label>
            <input
              id="ai-input"
              type="text"
              value={input}
              disabled={pending}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects, or contact..."
              className="flex-1 rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0 disabled:opacity-60"
            />
            <Button
              type="submit"
              variant="primaryStatic"
              size="md"
              disabled={pending || !input.trim()}
              className="disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {pending ? '…' : 'Ask'}
            </Button>
          </form>
        </div>
      </aside>
    </>
  );
}
