import { createContext, useContext } from 'react';

// Short message at the bottom of the screen (issue #198)
export type Message = {
  text: string;
  type?: 'success' | 'error';
  // Shows an "Undo" button
  onUndo?: () => void;
};

export const MessageContext = createContext<(message: Message) => void>(() => {});

// Use in a page:  const showMessage = useMessage();  showMessage({ text: 'Changes saved' });
export function useMessage() {
  return useContext(MessageContext);
}
