import { INLINE_AI_CHIPS } from '../data/portfolioData';
import useAiConversation from '../hooks/useAiConversation';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import AiMessageFeed from './AiMessageFeed';
import AiQuickChips from './ui/AiQuickChips';
import Button from './ui/Button';
import Card from './ui/Card';
import Icon from './ui/Icon';

const WELCOME_TEXT =
  'Ask about skills, shipped projects (WeLook, ChatUs), AWS & WsCube Tech certificates, education, or how to get in touch.';

export default function InlineAiAssistant() {
  const { ref, visible } = useRevealOnScroll();
  const { messages, input, setInput, pending, sendMessage, handleSubmit } =
    useAiConversation(WELCOME_TEXT, 'inline');

  return (
    <div ref={ref} className={`reveal-section ${visible ? 'is-visible' : ''}`}>
      <Card
        as="section"
        id="ai-assistant"
        variant="framed"
        padding="lg"
        className="scroll-mt-24 flex flex-col gap-gutter-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-secondary text-light-on-secondary shrink-0">
              <Icon name="smart_toy" size="lg" />
            </span>
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Portfolio Assistant
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Answers questions directly from the portfolio API with quick links to each section.
              </p>
            </div>
          </div>
        </div>

        <AiMessageFeed
          messages={messages}
          pending={pending}
          className="flex flex-col gap-gutter-sm max-h-64 overflow-y-auto p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant"
        />

        <AiQuickChips
          label="Topics:"
          chips={INLINE_AI_CHIPS}
          onSelect={(chip) => sendMessage(chip.prompt, chip.jump)}
        />

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm"
        >
          <label htmlFor="inline-ai-input" className="sr-only">
            Ask the Portfolio Assistant
          </label>
          <input
            id="inline-ai-input"
            type="text"
            value={input}
            disabled={pending}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about WeLook, ChatUs, React.js, or certifications..."
            className="flex-1 rounded border border-light-on-surface bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0 disabled:opacity-60"
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={pending || !input.trim()}
            iconLeft={pending ? undefined : 'send'}
            className="disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {pending ? 'Sending…' : 'Ask'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
