import { useCallback, useState } from 'react';
import { askPortfolioAssistant } from '../lib/api';

export default function useAiConversation(initialText, source = 'inline') {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: initialText,
    },
  ]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);

  const sendMessage = useCallback(
    async (prompt, overrideJump, shouldScroll = false) => {
      const cleaned = prompt.trim();
      if (!cleaned || pending) return;

      const stamp = Date.now();
      setMessages((prev) => [...prev, { id: `u-${stamp}`, sender: 'user', text: cleaned }]);
      setPending(true);

      try {
        const response = await askPortfolioAssistant(cleaned, source);
        const reply = response.data;
        const jumpTarget = overrideJump || reply.jump;

        setMessages((prev) => [
          ...prev,
          {
            id: `a-${stamp}`,
            sender: 'ai',
            text: reply.answer,
            jump: jumpTarget,
            jumpLabel: reply.jumpLabel,
          },
        ]);

        if (shouldScroll && jumpTarget) {
          const target = document.querySelector(jumpTarget);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${stamp}`,
            sender: 'ai',
            isError: true,
            text:
              error?.message ||
              'Assistant API is currently unavailable. Start the Express server and try again.',
          },
        ]);
      } finally {
        setPending(false);
      }
    },
    [pending, source]
  );

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      const trimmed = input.trim();
      if (!trimmed || pending) return;
      setInput('');
      sendMessage(trimmed);
    },
    [input, pending, sendMessage]
  );

  return {
    messages,
    input,
    setInput,
    pending,
    sendMessage,
    handleSubmit,
  };
}
