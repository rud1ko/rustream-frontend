import { Reply } from 'lucide-react'

import { useChat } from '@/hooks/useChat'

import type { ReplyMessage } from '@/store/chat/chat.types'

import { ChatAttention } from './ChatAttention'

interface ChatReplyPreviewProps {
	replyTo: ReplyMessage | null
}

export function ChatReplyPreview({ replyTo }: ChatReplyPreviewProps) {
	const { clearReply, getUserColor } = useChat()

	if (!replyTo) {
		return null
	}

	const color = getUserColor(replyTo.username)

	return (
		<ChatAttention onClose={clearReply}>
			<div className='mb-1 flex items-center gap-1.5'>
				<Reply className='size-4' />
				<span className='text-xs font-medium'>
					В ответ @{replyTo.username}:
				</span>
			</div>
			<p className='truncate text-xs text-muted-foreground'>
				<span style={{ color }}>{replyTo.username}</span>
				<span>: {replyTo.text}</span>
			</p>
		</ChatAttention>
	)
}
