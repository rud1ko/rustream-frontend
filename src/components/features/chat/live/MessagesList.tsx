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
	isDisabled: boolean
	userId?: string
}

type ChatMessage =
	FindChatMessagesByStreamQuery['findChatMessagesByStream'][number]

export function MessagesList({
	channel,
	isDisabled,
	userId
}: MessagesListProps) {
	const t = useTranslations('stream.chat')

	const scrollRef = useRef<HTMLDivElement>(null)
	const [initialMessages, setInitialMessages] = useState<ChatMessage[]>([])
	const [newMessages, setNewMessages] = useState<ChatMessage[]>([])
	const [hasNewMessage, setHasNewMessage] = useState(false)

	const { data: messagesData } = useFindChatMessagesByStreamQuery({
		variables: { streamId: channel.stream.id },
		fetchPolicy: 'network-only'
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

	const sortedInitialMessages = useMemo(
		() => [...initialMessages].reverse(),
		[initialMessages]
	)

	const sortedNewMessages = useMemo(
		() => [...newMessages].reverse(),
		[newMessages]
	)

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
			setInitialMessages(messagesData.findChatMessagesByStream)
			setTimeout(() => scrollToBottom(false), 0)
		}
	}, [messagesData, scrollToBottom])

	useEffect(() => {
		if (!newMessageData?.chatMessageAdded) return

		const wasAtBottom = isAtBottom()

		setNewMessages(prev => [newMessageData.chatMessageAdded, ...prev])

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
				<div className='flex flex-col px-2 pt-3'>
					{sortedInitialMessages.map(message => (
						<MessageItem
							key={message.id}
							message={message}
							isSponsor={sponsorIds.has(message.user.id)}
							isDisabled={isDisabled}
							isYourMessage={message.user.id === userId}
							userId={userId}
						/>
					))}
					<div className='px-4 py-2 text-center text-sm text-muted-foreground'>
						{t('welcome')}
					</div>
					{sortedNewMessages.map(message => (
						<MessageItem
							key={message.id}
							message={message}
							isSponsor={sponsorIds.has(message.user.id)}
							isDisabled={isDisabled}
							isYourMessage={message.user.id === userId}
							userId={userId}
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
