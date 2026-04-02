import {
	useConnectionState,
	useRemoteParticipant
} from '@livekit/components-react'
import { ConnectionState } from 'livekit-client'
import { MessageSquareOff } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'

import {
	Card,
	CardContent,
	CardHeader,
	CardTitle
} from '@/components/ui/common/Card'
import { Skeleton } from '@/components/ui/common/Skeleton'

import {
	type FindChannelByUsernameQuery,
	useFindMyFollowingsQuery,
	useFindSponsorsByChannelQuery
} from '@/graphql/generated/output'

import { useAuth } from '@/hooks/useAuth'
import { useChat } from '@/hooks/useChat'
import { useCurrent } from '@/hooks/useCurrent'

import { LoadingChat } from './LoadingChat'
import { MessagesList } from './MessagesList'
import { SendMessageForm } from './SendMessageForm'

interface LiveChatProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
	isChatEnabled: boolean
	isChatFollowersOnly: boolean
	isChatPremiumFollowersOnly: boolean
}

export function LiveChat({
	channel,
	isChatEnabled,
	isChatFollowersOnly,
	isChatPremiumFollowersOnly
}: LiveChatProps) {
	const t = useTranslations('stream.chat')

	const { isAuthenticated } = useAuth()
	const { user, isLoadingProfile } = useCurrent()
	const { clearReply } = useChat()

	const { data: followingsData, loading: isLoadingFollowings } =
		useFindMyFollowingsQuery({
			skip: !isAuthenticated
		})
	const followings = followingsData?.findMyFollowings ?? []

	const { data: sponsorsData, loading: isLoadingSponsors } =
		useFindSponsorsByChannelQuery({
			variables: {
				channelId: channel.id
			}
		})

	useEffect(() => {
		return clearReply()
	}, [])

	const sponsors = sponsorsData?.findSponsorsByChannel ?? []

	const isOwnerChannel = user?.id === channel.id
	const isFollower = followings.some(
		following => following.followingId === channel.id
	)
	const isSponsor = sponsors.some(sponsor => sponsor.user.id === user?.id)

	const connectionState = useConnectionState()
	const participant = useRemoteParticipant(channel.id)

	const isOnline =
		participant && connectionState === ConnectionState.Connected
	const isDisabled =
		!isOnline ||
		!isAuthenticated ||
		!isChatEnabled ||
		(isChatFollowersOnly && !isFollower && !isOwnerChannel) ||
		(isChatPremiumFollowersOnly && !isSponsor && !isOwnerChannel)

	if (
		connectionState === ConnectionState.Connecting ||
		isLoadingProfile ||
		isLoadingFollowings ||
		isLoadingSponsors
	) {
		return <LoadingChat />
	}

	return (
		<Card className='flex h-full w-full flex-col overflow-hidden rounded-none border-0 border-l'>
			<CardHeader className='flex-shrink-0 border-b py-2'>
				<CardTitle className='text-center text-lg'>
					{t('heading')}
				</CardTitle>
			</CardHeader>
			<CardContent className='flex min-h-0 flex-1 flex-col p-2'>
				{isOnline ? (
					<>
						<MessagesList
							channel={channel}
							isDisabled={isDisabled}
							userId={user?.id}
						/>
						<SendMessageForm
							channel={channel}
							isDisabled={isDisabled}
							isOwnerChannel={isOwnerChannel}
							isFollower={isFollower}
							isSponsor={isSponsor}
							isChatEnabled={isChatEnabled}
							isChatFollowersOnly={isChatFollowersOnly}
							isChatPremiumFollowersOnly={
								isChatPremiumFollowersOnly
							}
						/>
					</>
				) : (
					<div className='flex h-full flex-col items-center justify-center'>
						<MessageSquareOff className='size-10 text-muted-foreground' />
						<h2 className='mt-3 text-xl font-medium'>
							{t('unavailable')}
						</h2>
						<p className='mt-1 w-full text-center text-muted-foreground'>
							{t('unavailableMessage')}
						</p>
					</div>
				)}
			</CardContent>
		</Card>
	)
}

export function LiveChatSkeleton() {
	return <Skeleton className='h-full w-full rounded-none border-l' />
}
