import { Heading } from '@/components/ui/elements/Heading'

import type { FindAllOnlineStreamsQuery } from '@/graphql/generated/output'

import { StreamCard } from './StreamCard'
import { getTranslations } from 'next-intl/server'

interface StreamsOnlineListProps {
	heading?: string
	streams: FindAllOnlineStreamsQuery["findAllOnlineStreams"]
}

export async function StreamsOnlineList({ heading, streams }: StreamsOnlineListProps) {
	const t = await getTranslations('home.liveStreamsHeading')

	return (
		<>
			{heading && <Heading title={heading} />}
			{streams.length ? (<div className='mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
				{streams.map((stream, index) => (
					<StreamCard key={index} stream={stream} />
				))}
			</div>) : <p className='mt-3 w-full text-muted-foreground'>
				{t('emptyText')}
			</p>}
		</>
	)
}
