import { useParticipants } from '@livekit/components-react'
import { Clock, User } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

import { formatDuration } from '@/utils/format-duration'
import { getElapsedSeconds } from '@/utils/get-elapsed-seconds'

interface StreamStatsProps {
	startedAt: string | null
	isLive: boolean
}

export function StreamStats({ startedAt, isLive }: StreamStatsProps) {
	const t = useTranslations('stream.info')

	const participants = useParticipants()

	const [elapsedTime, setElapsedTime] = useState(() =>
		getElapsedSeconds(startedAt)
	)

	const participantCount = participants.length - 1

	useEffect(() => {
		if (!startedAt || !isLive) {
			setElapsedTime(0)
			return
		}

		setElapsedTime(getElapsedSeconds(startedAt))

		const interval = setInterval(() => {
			setElapsedTime(getElapsedSeconds(startedAt))
		}, 1000)

		return () => clearInterval(interval)
	}, [startedAt, isLive])

	if (!isLive) {
		return (
			<p className='text-xs font-semibold text-muted-foreground'>
				{t('offline')}
			</p>
		)
	}

	return (
		<div className='flex items-center gap-x-3 text-xs font-semibold'>
			<div className='flex items-center gap-x-1 text-rose-500'>
				<User className='size-4' />
				{participantCount} {t('viewers')}
			</div>
			<div className='flex items-center gap-x-1 text-muted-foreground'>
				<Clock className='size-4' />
				{formatDuration(elapsedTime)}
			</div>
		</div>
	)
}
