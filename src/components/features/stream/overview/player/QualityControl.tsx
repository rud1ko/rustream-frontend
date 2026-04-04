import { useParticipantTracks } from '@livekit/components-react'
import {
	RemoteParticipant,
	RemoteTrackPublication,
	Track,
	VideoQuality
} from 'livekit-client'
import { Settings } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback } from 'react'

import { Button } from '@/components/ui/common/Button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger
} from '@/components/ui/common/DropdownMenu'
import { Hint } from '@/components/ui/elements/Hint'

import { useStream } from '@/hooks/useStream'

export type QualityOption = VideoQuality | 'auto'

interface QualityControlProps {
	participant: RemoteParticipant
	container?: HTMLElement | null
}

const QUALITY_OPTIONS: { value: QualityOption; label: string }[] = [
	{ value: 'auto', label: 'Авто' },
	{ value: VideoQuality.HIGH, label: '1080p' },
	{ value: VideoQuality.MEDIUM, label: '720p' },
	{ value: VideoQuality.LOW, label: '360p' }
]

export function QualityControl({
	participant,
	container
}: QualityControlProps) {
	const t = useTranslations('stream.video.player.quality')
	const { quality, setQuality } = useStream()

	const tracks = useParticipantTracks(
		[Track.Source.Camera, Track.Source.Microphone],
		participant.identity
	)

	const applyQuality = useCallback(
		(q: QualityOption) => {
			if (q === 'auto') {
				tracks.forEach(track => {
					if (
						track.source === Track.Source.Camera &&
						track.publication instanceof RemoteTrackPublication
					) {
						track.publication.setVideoQuality(VideoQuality.HIGH)
						track.publication.setVideoFPS(0)
					}
				})
			} else {
				tracks.forEach(track => {
					if (
						track.source === Track.Source.Camera &&
						track.publication instanceof RemoteTrackPublication
					) {
						track.publication.setVideoQuality(q)
					}
				})
			}
		},
		[tracks]
	)

	const handleQualityChange = useCallback(
		(newQuality: QualityOption) => {
			setQuality(newQuality)
			applyQuality(newQuality)
		},
		[setQuality, applyQuality]
	)

	const currentLabel =
		QUALITY_OPTIONS.find(opt => opt.value === quality)?.label ?? t('auto')

	return (
		<DropdownMenu>
			<Hint label={'Качество'} asChild>
				<DropdownMenuTrigger asChild>
					<Button
						variant='ghost'
						size='icon'
						className='w-full gap-1.5 rounded-2xl px-2 text-white hover:bg-white/20 hover:text-white'
						onDoubleClick={e => e.stopPropagation()}
					>
						<Settings className='size-5 text-white' />
						<span className='text-sm text-white'>
							{currentLabel}
						</span>
					</Button>
				</DropdownMenuTrigger>
			</Hint>

			<DropdownMenuContent
				align='end'
				container={container}
				onDoubleClick={e => e.stopPropagation()}
			>
				{QUALITY_OPTIONS.map(option => (
					<DropdownMenuItem
						key={option.value}
						onClick={() => handleQualityChange(option.value)}
						className={quality === option.value ? 'bg-accent' : ''}
					>
						{option.label === 'Авто' ? t('auto') : option.label}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
