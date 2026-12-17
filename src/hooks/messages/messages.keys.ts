export const messagesKeys = {
  all: ['messages'] as const,
  chat: () => [...messagesKeys.all, 'chat'] as const,
}
