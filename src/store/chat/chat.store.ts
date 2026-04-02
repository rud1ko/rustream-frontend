import { create } from 'zustand'

import type { ChatStore } from './chat.types'

export const chatStore = create<ChatStore>(set => ({
	replyTo: null,

	setReplyTo: message => set({ replyTo: message }),

	clearReply: () => set({ replyTo: null })
}))
