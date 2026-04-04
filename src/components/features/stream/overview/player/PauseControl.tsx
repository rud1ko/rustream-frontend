import { useParticipantTracks } from '@livekit/components-react'
import { RemoteTrackPublication, Track } from 'livekit-client'
import { Pause, Play } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

import { Button } from '@/components/ui/common/Button'
import { Hint } from '@/components/ui/elements/Hint'

import { useStream } from '@/hooks/useStream'

interface PauseControlProps {
	participantIdentity?: string
}

export function PauseControl({ participantIdentity }: PauseControlProps) {
	const t = useTranslations('stream.video.player.pause')
	const { isPaused, setIsPaused } = useStream()
	const initialSyncDone = useRef(false)

	const tracks = useParticipantTracks(
		[Track.Source.Camera, Track.Source.Microphone],
		participantIdentity
	)

	useEffect(() => {
		if (tracks.length > 0 && !initialSyncDone.current) {
			initialSyncDone.current = true
			setIsPaused(false)
		}
	}, [tracks, setIsPaused])

	function togglePause() {
		const newPaused = !isPaused

		tracks.forEach(track => {
			if (track.publication instanceof RemoteTrackPublication) {
				track.publication.setEnabled(!newPaused)
			}
		})

		setIsPaused(newPaused)
	}

	const Icon = isPaused ? Play : Pause
	const label = isPaused ? t('play') : t('pause')

	return (
		<div onDoubleClick={e => e.stopPropagation()}>
			<Hint label={label} asChild>
				<Button
					variant='ghost'
					size='icon'
					onClick={togglePause}
					className='hover:bg-white/20'
				>
					<Icon className='size-6 text-white' />
				</Button>
			</Hint>
		</div>
	)
}
