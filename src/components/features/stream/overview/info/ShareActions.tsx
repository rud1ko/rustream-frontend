import { Share } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { FaReddit, FaTelegram, FaVk } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import {
	RedditShareButton,
	TelegramShareButton,
	TwitterShareButton,
	VKShareButton
} from 'react-share'
import { toast } from 'sonner'

import { CopyLink } from '@/components/images/CopyLink'
import { Button } from '@/components/ui/common/Button'
import {
	Popover,
	PopoverContent,
	PopoverTrigger
} from '@/components/ui/common/Popover'

import type { FindChannelByUsernameQuery } from '@/graphql/generated/output'

interface ShareActionsProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
}

export function ShareActions({ channel }: ShareActionsProps) {
	const t = useTranslations('stream.actions.share')

	const shareUrl = `${window.location.origin}/${channel.username}`

	const handleCopyToClipboard = async () => {
		try {
			await navigator.clipboard.writeText(window.location.href)

			toast.success(t('successCopyLink'))
		} catch (err) {
			toast.error(t('errorCopyLink'))
		}
	}

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant='ghost' size='lgIcon'>
					<Share className='size-5' />
				</Button>
			</PopoverTrigger>
			<PopoverContent side='top' className='w-[350px]'>
				<h2 className='font-medium'>{t('heading')}</h2>
				<div className='mt-4 flex justify-between gap-3'>
					<TelegramShareButton url={shareUrl}>
						<div className='flex h-[50px] w-[50px] items-center justify-center rounded-md bg-sky-500 transition-transform hover:-translate-y-1.5'>
							<FaTelegram className='size-7 text-white' />
						</div>
					</TelegramShareButton>
					<TwitterShareButton url={shareUrl}>
						<div className='flex h-[50px] w-[50px] items-center justify-center rounded-md bg-black transition-transform hover:-translate-y-1.5'>
							<FaXTwitter className='size-7 text-white' />
						</div>
					</TwitterShareButton>
					<VKShareButton url={shareUrl}>
						<div className='flex h-[50px] w-[50px] items-center justify-center rounded-md bg-sky-700 transition-transform hover:-translate-y-1.5'>
							<FaVk className='size-7 text-white' />
						</div>
					</VKShareButton>
					<RedditShareButton url={shareUrl}>
						<div className='flex h-[50px] w-[50px] items-center justify-center rounded-md bg-orange-600 transition-transform hover:-translate-y-1.5'>
							<FaReddit className='size-7 text-white' />
						</div>
					</RedditShareButton>
					<div
						className='flex h-[50px] w-[50px] cursor-pointer items-center justify-center rounded-md bg-[#9147ff] transition-transform hover:-translate-y-1.5'
						onClick={handleCopyToClipboard}
					>
						<CopyLink />
					</div>
				</div>
			</PopoverContent>
		</Popover>
	)
}
