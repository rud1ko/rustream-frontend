import { Medal, Reply, Send } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useCallback } from 'react'

import { FindChatMessagesByStreamQuery } from '@/graphql/generated/output'

import { useChat } from '@/hooks/useChat'

import { APP_URL } from '@/libs/constants/url.constants'

import { cn } from '@/utils/tw-merge'

interface MessageItemProps {
	message: FindChatMessagesByStreamQuery['findChatMessagesByStream'][0]
	isSponsor: boolean
	isDisabled: boolean
	isYourMessage: boolean
	userId?: string
}

export function MessageItem({
	message,
	isSponsor,
	isDisabled,
	isYourMessage,
	userId
}: MessageItemProps) {
	const t = useTranslations('stream.chat.messageItem')
	const { setReplyTo, getUserColor } = useChat()

	const color = getUserColor(message.user.username)
	const replyTo = message.replyTo

	const handleReply = () => {
		setReplyTo({
			id: message.id,
			username: message.user.username,
			text: message.text
		})
	}

	const formattedTime = new Date(message.createdAt).toLocaleTimeString([], {
		hour: '2-digit',
		minute: '2-digit'
	})

	const getMessageAuthor = useCallback(() => {
		const content = (
			<p className='flex items-center whitespace-nowrap text-sm font-semibold'>
				{isSponsor && (
					<Medal className='mr-1 size-3.5' style={{ color }} />
				)}
				<span className='truncate' style={{ color }}>
					{message.user.username}
				</span>
			</p>
		)

		if (userId === message.user.id) {
			return content
		}

		return (
			<Link href={`${APP_URL}/${message.user.username}`} target='_blank'>
				{content}
			</Link>
		)
	}, [isSponsor, color, message.user.username, message.user.id, userId])

	return (
		<div
			className={cn(
				'group relative flex gap-2 rounded-md p-2 hover:bg-accent',
				userId === replyTo?.user.id && 'border border-primary'
			)}
		>
			<p className='text-sm text-muted-foreground'>{formattedTime}</p>
			<div className='flex min-w-0 flex-1 flex-col gap-0.5'>
				{replyTo && (
					<div className='flex min-w-0 items-center gap-1 text-xs text-muted-foreground'>
						<Send className='size-3 flex-shrink-0' />
						<span className='flex-shrink-0'>{t('reply')}</span>
						<span
							className='flex-shrink-0 font-medium'
							style={{
								color: getUserColor(replyTo.user.username)!
							}}
						>
							@{replyTo.user.username}:
						</span>
						<span className='truncate'>{replyTo.text}</span>
					</div>
				)}
				<div className='flex flex-wrap items-baseline gap-1'>
					{getMessageAuthor()}
					<p className='break-all text-sm'>{message.text}</p>
				</div>
			</div>
			{!isYourMessage && !isDisabled && (
				<button
					onClick={handleReply}
					className='absolute -right-2 -top-2 z-10 flex size-[32px] items-center justify-center rounded-full border border-border bg-background opacity-0 transition-all duration-200 hover:border-primary hover:text-primary group-hover:opacity-100'
				>
					<Reply size={20} />
				</button>
			)}
		</div>
	)
}
