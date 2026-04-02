'use client'

import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/common/Button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle
} from '@/components/ui/common/Dialog'

interface ChatRulesDialogProps {
	isOpen: boolean
	onAccept: () => void
	onClose: () => void
}

export function ChatRulesDialog({
	isOpen,
	onAccept,
	onClose
}: ChatRulesDialogProps) {
	const t = useTranslations('stream.chat.rules')

	return (
		<Dialog open={isOpen} onOpenChange={open => !open && onClose()}>
			<DialogContent className='max-w-md'>
				<DialogHeader>
					<DialogTitle>{t('heading')}</DialogTitle>
					<DialogDescription>{t('description')}</DialogDescription>
				</DialogHeader>
				<ul className='space-y-2 text-sm text-muted-foreground'>
					<li>• {t('rule1')}</li>
					<li>• {t('rule2')}</li>
					<li>• {t('rule3')}</li>
					<li>• {t('rule4')}</li>
					<li>• {t('rule5')}</li>
				</ul>
				<DialogFooter>
					<Button onClick={onAccept}>{t('accept')}</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
