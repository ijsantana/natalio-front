export const chatPresenceKeys = {
  all: ['chat-presence'] as const,
  other: () => [...chatPresenceKeys.all, 'other'] as const,
}
