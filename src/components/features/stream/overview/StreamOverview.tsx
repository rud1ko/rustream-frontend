'use client'

import { LiveKitRoom } from '@livekit/components-react'

import type { FindChannelByUsernameQuery } from '@/graphql/generated/output'

import { useStream } from '@/hooks/useStream'
import { useStreamToken } from '@/hooks/useStreamToken'

import { LiveChat, LiveChatSkeleton } from '../../chat/live/LiveChat'

import { AboutChannel, AboutChannelSkeleton } from './info/AboutChannel'
import { ChannelTargets } from './info/ChannelTargets'
import { StreamInfo, StreamInfoSkeleton } from './info/StreamInfo'
import { StreamVideo, StreamVideoSkeleton } from './player/StreamVideo'

interface StreamOverviewProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
}

export function StreamOverview({ channel }: StreamOverviewProps) {
	const { token, name, identity } = useStreamToken(channel.id)
	const { reset: resetStream } = useStream()

	if (!token || !name || !identity) {
		return <StreamOverviewSkeleton />
	}

	return (
		<div className='-m-8 h-[calc(100vh-75px)] w-[calc(100%+4rem)] overflow-x-hidden'>
			<LiveKitRoom
				token={token}
				serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_WS_URL}
				className='relative h-full w-full'
				onDisconnected={resetStream}
			>
				<div className='scrollbar-hide h-full overflow-y-auto lg:mr-[22rem]'>
					<StreamVideo channel={channel} />
					<div className='p-4'>
						<StreamInfo channel={channel} />
						<div className='mt-6 flex gap-4 flex-wrap'>
							<AboutChannel channel={channel} />
							<ChannelTargets channel={channel} />
						</div>
					</div>
				</div>
				<div className='fixed right-0 top-[75px] hidden h-[calc(100vh-75px)] w-[22rem] overflow-hidden overscroll-contain lg:block'>
					<LiveChat
						channel={channel}
						isChatEnabled={channel.stream.isChatEnabled}
						isChatFollowersOnly={channel.stream.isChatFollowersOnly}
						isChatPremiumFollowersOnly={
							channel.stream.isChatPremiumFollowersOnly
						}
					/>
				</div>
			</LiveKitRoom>
		</div>
	)
}

export function StreamOverviewSkeleton() {
	return (
		<div className='-m-8 h-[calc(100vh-75px)] w-[calc(100%+4rem)] overflow-x-hidden'>
			<div className='relative h-full w-full'>
				<div className='scrollbar-hide h-full overflow-y-auto lg:mr-[22rem]'>
					<StreamVideoSkeleton />
					<div className='p-4'>
						<StreamInfoSkeleton />
						<AboutChannelSkeleton />
					</div>
				</div>
				<div className='fixed right-0 top-[75px] hidden h-[calc(100vh-75px)] w-[22rem] overflow-hidden overscroll-contain lg:block'>
					<LiveChatSkeleton />
				</div>
			</div>
		</div>
	)
}
