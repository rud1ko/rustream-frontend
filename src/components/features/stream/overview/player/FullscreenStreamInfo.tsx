import { ChannelAvatar } from '@/components/ui/elements/ChannelAvatar'

import { FindChannelByUsernameQuery } from '@/graphql/generated/output'

import { useParticipantsCount } from '@/hooks/useParticipantsCount'

interface FullscreenStreamInfoProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
}

export const FullscreenStreamInfo = ({
	channel
}: FullscreenStreamInfoProps) => {
	const participantsCount = useParticipantsCount()

	return (
		<div className='absolute left-4 top-4 flex'>
			<ChannelAvatar channel={channel} size='lg' />
			<div className='flex flex-col items-start pl-2 text-white'>
				<h2 className='text-sm font-semibold'>{channel.username}</h2>
				<p className='text-sm'>{channel.stream.title}</p>
				<p className='text-sm'>
					{`Играет ${channel.stream.category?.title} для ${participantsCount} зрителей`}
				</p>
			</div>
		</div>
	)
}
