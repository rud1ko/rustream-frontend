'use client'

import { Loader } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

import { Button } from '@/components/ui/common/Button'

import { useCurrent } from '@/hooks/useCurrent'

import { ProfileMenu } from './ProfileMenu'

export function HeaderMenu() {
	const t = useTranslations('layout.header.headerMenu')
	const { user, isLoadingProfile } = useCurrent()

	if (isLoadingProfile) {
		return (
			<div className='ml-auto flex items-center gap-x-4'>
				<Loader className='size-6 animate-spin text-muted-foreground' />
			</div>
		)
	}

	return (
		<div className='ml-auto flex items-center gap-x-4'>
			{user ? (
				<ProfileMenu />
			) : (
				<>
					<Link href='/account/login'>
						<Button variant='secondary'>{t('login')}</Button>
					</Link>
					<Link href='/account/create'>
						<Button>{t('register')}</Button>
					</Link>
				</>
			)}
		</div>
	)
}
