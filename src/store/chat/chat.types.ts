export interface ReplyMessage {
	id: string
	username: string
	text: string
}

export interface ChatStore {
	replyTo: ReplyMessage | null
	setReplyTo: (message: ReplyMessage | null) => void
	clearReply: () => void
}
