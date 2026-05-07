import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { ChannelTargetsTable } from '@/components/features/user/targets/ChannelTargetsTable'

import { NO_INDEX_PAGE } from '@/libs/constants/seo.constants'

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('dashboard.targets.header')

	return {
		title: t('heading'),
		description: t('description'),
		...NO_INDEX_PAGE
	}
}

export default function TargetsPage() {
	return <ChannelTargetsTable />
}
