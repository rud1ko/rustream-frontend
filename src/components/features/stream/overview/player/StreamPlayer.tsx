import { useParticipantTracks } from '@livekit/components-react'
import { RemoteParticipant, Track } from 'livekit-client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useEventListener } from 'usehooks-ts'

import { LiveBadge } from '@/components/ui/elements/LiveBadge'

import { FindChannelByUsernameQuery } from '@/graphql/generated/output'

import { useStream } from '@/hooks/useStream'

import { cn } from '@/utils/tw-merge'

import { FullscreenControl } from './FullscreenControl'
import { FullscreenStreamInfo } from './FullscreenStreamInfo'
import { PauseControl } from './PauseControl'
import { QualityControl } from './QualityControl'
import { VolumeControl } from './VolumeControl'

interface StreamPlayerProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
	participant: RemoteParticipant
}

const CONTROLS_HIDE_DELAY = 3000

export function StreamPlayer({ channel, participant }: StreamPlayerProps) {
	const videoRef = useRef<HTMLVideoElement>(null)
	const wrapperRef = useRef<HTMLDivElement>(null)
	const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null)

	const { volume, isFullscreen, setVolume, setIsFullscreen } = useStream()

	const [showControls, setShowControls] = useState(true)

	const resetHideTimer = useCallback(() => {
		setShowControls(true)

		if (hideTimeoutRef.current) {
			clearTimeout(hideTimeoutRef.current)
		}

		if (isFullscreen) {
			hideTimeoutRef.current = setTimeout(() => {
				setShowControls(false)
			}, CONTROLS_HIDE_DELAY)
		}
	}, [isFullscreen])

	const handleMouseMove = useCallback(() => {
		resetHideTimer()
	}, [resetHideTimer])

	const handleMouseLeave = useCallback(() => {
		if (isFullscreen) {
			setShowControls(false)
		}
	}, [isFullscreen])

	useEffect(() => {
		if (isFullscreen) {
			resetHideTimer()
		} else {
			setShowControls(true)
			if (hideTimeoutRef.current) {
				clearTimeout(hideTimeoutRef.current)
			}
		}

		return () => {
			if (hideTimeoutRef.current) {
				clearTimeout(hideTimeoutRef.current)
			}
		}
	}, [isFullscreen, resetHideTimer])

	function onVolumeChange(value: number) {
		setVolume(+value)

		if (videoRef.current) {
			videoRef.current.muted = value === 0
			videoRef.current.volume = +value * 0.01
		}
	}

	function toggleMute() {
		const isMuted = volume === 0
		const newVolume = isMuted ? 50 : 0

		setVolume(newVolume)

		if (videoRef.current) {
			videoRef.current.muted = !isMuted
			videoRef.current.volume = isMuted ? 0.5 : 0
		}
	}

	useEffect(() => {
		if (videoRef.current) {
			videoRef.current.muted = volume === 0
			videoRef.current.volume = volume * 0.01
		}
	}, [volume])

	function toggleFullscreen() {
		if (isFullscreen) {
			document.exitFullscreen()
		} else if (wrapperRef.current) {
			wrapperRef.current.requestFullscreen()
		}
	}

	function handleFullscreenChange() {
		const isCurrentlyFullscreen = document.fullscreenElement !== null

		setIsFullscreen(isCurrentlyFullscreen)
	}

	useEventListener(
		'fullscreenchange' as keyof WindowEventMap,
		handleFullscreenChange
	)

	useParticipantTracks(
		[Track.Source.Camera, Track.Source.Microphone],
		participant.identity
	)
		// eslint-disable-next-line react-hooks/refs
		.forEach(track => {
			try {
				if (videoRef.current && track.publication.track) {
					track.publication.track.attach(videoRef.current)
				}
			} catch {
				// Participant may have disconnected
			}
		})

	return (
		<div
			ref={wrapperRef}
			className={cn(
				'relative flex h-full select-none',
				isFullscreen && !showControls && 'cursor-none'
			)}
			onMouseMove={isFullscreen ? handleMouseMove : undefined}
			onMouseLeave={isFullscreen ? handleMouseLeave : undefined}
			onDoubleClick={toggleFullscreen}
		>
			<video ref={videoRef} />
			<div
				className={cn(
					'absolute top-0 h-full w-full transition-opacity duration-300',
					isFullscreen
						? showControls
							? 'opacity-100'
							: 'pointer-events-none opacity-0'
						: 'opacity-0 hover:opacity-100'
				)}
			>
				<div className='absolute top-0 h-16 w-full bg-gradient-to-b from-black/60 to-transparent' />
				{isFullscreen && <FullscreenStreamInfo channel={channel} />}
				<div className='absolute right-4 top-4'>
					<LiveBadge />
				</div>
				<div className='absolute bottom-0 flex h-16 w-full items-center justify-between bg-gradient-to-t from-black/60 to-transparent px-4'>
					<div className='flex items-center gap-2'>
						<PauseControl
							participantIdentity={participant.identity}
						/>
						<VolumeControl
							onToggle={toggleMute}
							onChange={onVolumeChange}
							value={volume}
						/>
					</div>
					<div className='flex items-center gap-2'>
						<QualityControl
							participant={participant}
							// eslint-disable-next-line react-hooks/refs
							container={wrapperRef.current}
						/>
						<FullscreenControl
							isFullscreen={isFullscreen}
							onToggle={toggleFullscreen}
						/>
					</div>
				</div>
			</div>
		</div>
	)
}
