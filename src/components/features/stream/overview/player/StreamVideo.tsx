import {
	useConnectionState,
	useParticipantTracks,
	useRemoteParticipant
} from '@livekit/components-react'
import { ConnectionState, Track } from 'livekit-client'
import { JSX } from 'react'

import { Skeleton } from '@/components/ui/common/Skeleton'

import { FindChannelByUsernameQuery } from '@/graphql/generated/output'

import { LoadingStream } from './LoadingStream'
import { OfflineStream } from './OfflineStream'
import { StreamPlayer } from './StreamPlayer'

interface StreamVideoProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
}

export function StreamVideo({ channel }: StreamVideoProps) {
	const connectionState = useConnectionState()
	const participant = useRemoteParticipant(channel.id)

	const tracks = useParticipantTracks(
		[Track.Source.Camera, Track.Source.Microphone],
		participant?.identity
	)

	let content: JSX.Element

	if (!participant && connectionState === ConnectionState.Connected) {
		content = <OfflineStream channel={channel} />
	} else if (!participant || tracks.length === 0) {
		content = <LoadingStream />
	} else {
		content = <StreamPlayer channel={channel} participant={participant} />
	}

	return <div className='group relative aspect-video'>{content}</div>
}

export function StreamVideoSkeleton() {
	return (
		<div className='aspect-video'>
			<Skeleton className='h-full w-full rounded-none' />
		</div>
	)
}
