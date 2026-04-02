import { ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { Button } from '@/components/ui/common/Button'

import {
	type FindChannelByUsernameQuery,
	type FindChatMessagesByStreamQuery,
	useChatMessageAddedSubscription,
	useFindChatMessagesByStreamQuery,
	useFindSponsorsByChannelQuery
} from '@/graphql/generated/output'

import { MessageItem } from './MessageItem'

interface MessagesListProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
}

type ChatMessage =
	FindChatMessagesByStreamQuery['findChatMessagesByStream'][number]

export function MessagesList({ channel }: MessagesListProps) {
	const t = useTranslations('stream.chat')

	const scrollRef = useRef<HTMLDivElement>(null)
	const [messages, setMessages] = useState<ChatMessage[]>([])
	const [hasNewMessage, setHasNewMessage] = useState(false)

	const { data: messagesData } = useFindChatMessagesByStreamQuery({
		variables: { streamId: channel.stream.id }
	})

	const { data: sponsorsData } = useFindSponsorsByChannelQuery({
		variables: { channelId: channel.id }
	})

	const { data: newMessageData } = useChatMessageAddedSubscription({
		variables: { streamId: channel.stream.id }
	})

	const sponsorIds = useMemo(
		() =>
			new Set(
				sponsorsData?.findSponsorsByChannel?.map(s => s.user.id) ?? []
			),
		[sponsorsData]
	)

	const sortedMessages = useMemo(() => [...messages].reverse(), [messages])

	const isAtBottom = useCallback(() => {
		if (!scrollRef.current) return true
		const { scrollTop, scrollHeight, clientHeight } = scrollRef.current
		return scrollHeight - scrollTop - clientHeight <= 10
	}, [])

	const scrollToBottom = useCallback((smooth = true) => {
		scrollRef.current?.scrollTo({
			top: scrollRef.current.scrollHeight,
			behavior: smooth ? 'smooth' : 'instant'
		})
		setHasNewMessage(false)
	}, [])

	const handleScroll = useCallback(() => {
		if (isAtBottom()) {
			setHasNewMessage(false)
		}
	}, [isAtBottom])

	useEffect(() => {
		if (messagesData?.findChatMessagesByStream) {
			setMessages(messagesData.findChatMessagesByStream)
		}
	}, [messagesData])

	useEffect(() => {
		if (!newMessageData?.chatMessageAdded) return

		const wasAtBottom = isAtBottom()

		setMessages(prev => [newMessageData.chatMessageAdded, ...prev])

		if (wasAtBottom) {
			setTimeout(() => scrollToBottom(), 0)
		} else {
			setHasNewMessage(true)
		}
	}, [newMessageData, isAtBottom, scrollToBottom])

	return (
		<div className='relative min-h-0 flex-1'>
			<div
				ref={scrollRef}
				onScroll={handleScroll}
				className='scrollbar-hide h-full overflow-y-auto'
			>
				<div className='flex flex-col'>
					{sortedMessages.map(message => (
						<MessageItem
							key={message.id}
							message={message}
							isSponsor={sponsorIds.has(message.user.id)}
						/>
					))}
				</div>
			</div>
			{hasNewMessage && (
				<Button
					variant='secondary'
					onClick={() => scrollToBottom()}
					className='absolute bottom-2 left-1/2 -translate-x-1/2 opacity-80 hover:opacity-100'
				>
					<ChevronDown className='mr-1 size-4' />
					{t('newMessage')}
				</Button>
			)}
		</div>
	)
}
