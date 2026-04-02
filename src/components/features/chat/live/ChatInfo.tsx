import { Info } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { useAuth } from '@/hooks/useAuth'

import { ChatAttention } from './ChatAttention'

interface ChatInfoProps {
	isOwnerChannel: boolean
	isFollower: boolean
	isSponsor: boolean
	isChatEnabled: boolean
	isChatFollowersOnly: boolean
	isChatPremiumFollowersOnly: boolean
}

export function ChatInfo({
	isOwnerChannel,
	isFollower,
	isSponsor,
	isChatEnabled,
	isChatFollowersOnly,
	isChatPremiumFollowersOnly
}: ChatInfoProps) {
	const t = useTranslations('stream.chat.info')

	const { isAuthenticated } = useAuth()

	let message = ''

	if (!isAuthenticated) {
		message = t('authRequired')
	} else if (!isChatEnabled) {
		message = t('chatDisabled')
	} else if (isOwnerChannel) {
		return null
	} else if (isChatPremiumFollowersOnly && !isSponsor) {
		message = t('premiumFollowersOnly')
	} else if (isChatFollowersOnly && !isFollower) {
		message = t('followersOnly')
	} else {
		return null
	}

	return (
		<ChatAttention>
			<div className='flex items-center text-xs font-medium'>
				<Info className='mr-1.5 size-3.5' />
				<span>{message}</span>
			</div>
		</ChatAttention>
	)
}
