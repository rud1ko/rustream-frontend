import { Skeleton } from '@/components/ui/common/Skeleton'
import { ChannelAvatar } from '@/components/ui/elements/ChannelAvatar'
import { ChannelVerified } from '@/components/ui/elements/ChannelVerified'

import type { FindChannelByUsernameQuery } from '@/graphql/generated/output'

import { StreamActions, StreamActionsSkeleton } from './StreamActions'
import { StreamStats } from './StreamStats'

interface StreamInfoProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
}

export function StreamInfo({ channel }: StreamInfoProps) {
	return (
		<div className='space-y-5'>
			<h1 className='text-xl font-semibold'>
				{channel.stream.title}{' '}
				{channel.stream.category &&
					` | ${channel.stream.category.title}`}
			</h1>
			<div className='flex flex-col items-start justify-between lg:flex-row'>
				<div className='flex items-center gap-x-3 px-1'>
					<ChannelAvatar
						channel={channel}
						isLive={channel.stream.isLive}
						size='lg'
					/>
					<div className='space-y-1'>
						<h2 className='flex items-center gap-x-2 text-lg font-semibold'>
							{channel.displayName}
							{channel.isVerified && <ChannelVerified />}
						</h2>
						<StreamStats
							startedAt={channel.stream.startedAt}
							isLive={channel.stream.isLive}
						/>
					</div>
				</div>
				<StreamActions channel={channel} />
			</div>
		</div>
	)
}

export function StreamInfoSkeleton() {
	return (
		<div className='space-y-5'>
			<Skeleton className='h-7 w-[60%]' />
			<div className='flex flex-col items-start justify-between lg:flex-row'>
				<div className='flex items-center gap-x-3 px-1'>
					<Skeleton className='size-14 rounded-full' />
					<div className='space-y-2.5'>
						<Skeleton className='h-4 w-32' />
						<Skeleton className='h-3 w-20' />
					</div>
				</div>
				<StreamActionsSkeleton />
			</div>
		</div>
	)
}
