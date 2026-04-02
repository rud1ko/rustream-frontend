import { Loader } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { Card } from '@/components/ui/common/Card'

export function LoadingChat() {
	const t = useTranslations('stream.chat')

	return (
		<Card className='flex h-full w-full flex-col items-center justify-center rounded-none border-0 border-l'>
			<Loader className='size-10 animate-spin text-muted-foreground' />
			<p className='mt-3 text-lg text-muted-foreground'>{t('loading')}</p>
		</Card>
	)
}
