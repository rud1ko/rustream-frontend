import { useTranslations } from 'next-intl'
import { useMemo } from 'react'

import { FollowersTargetLogo } from '@/components/images/FollowersTargetLogo'
import { SubscriptionsTargetLogo } from '@/components/images/SubscrptionsTargetLogo'
import { Card, CardContent } from '@/components/ui/common/Card'
import { Progress } from '@/components/ui/common/Progress'

import {
	ChannelTargetType,
	FindChannelByUsernameQuery
} from '@/graphql/generated/output'

type ChannelTarget =
	FindChannelByUsernameQuery['findChannelByUsername']['channelTargets'][0]

interface ChannelTargetsProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
}

interface TargetCardProps {
	target: ChannelTarget
	currentValue: number
	label: string
	icon: React.ReactNode
}

function TargetCard({ target, currentValue, label, icon }: TargetCardProps) {
	const t = useTranslations('stream.channelTargets')

	const progress = useMemo(
		() => Math.min((currentValue / target.value) * 100, 100),
		[currentValue, target.value]
	)

	const remaining = target.value - currentValue
	const isCompleted = remaining <= 0

	return (
		<Card>
			<CardContent className='space-y-3 p-4'>
				<div className='flex items-center gap-3'>
					{icon}
					<div className='flex flex-col'>
						<h3 className='text-sm font-medium text-muted-foreground'>
							{isCompleted
								? t('completed')
								: t('remaining', { count: remaining })}
						</h3>
						<p className='text-sm'>
							<span className='font-semibold'>{currentValue}</span>
							<span className='text-muted-foreground'>
								/{target.value}
							</span>{' '}
							{label}
						</p>
					</div>
				</div>
				<Progress value={progress} />
			</CardContent>
		</Card>
	)
}

export function ChannelTargets({ channel }: ChannelTargetsProps) {
	const t = useTranslations('stream.channelTargets')

	if (!channel.channelTargets.length) {
		return null
	}

	const getTargetProps = (target: ChannelTarget) => {
		switch (target.type) {
			case ChannelTargetType.Followers:
				return {
					currentValue: channel.followings.length,
					label: t('followers'),
					icon: <FollowersTargetLogo />
				}
			case ChannelTargetType.Subscriptions:
				return {
					currentValue: channel.sponsorshipSubscriptions.length,
					label: t('subscriptions'),
					icon: <SubscriptionsTargetLogo />
				}
			default:
				return null
		}
	}

	return (
		<div className='flex w-80 flex-col gap-3'>
			<h2 className='text-xl'>{t('heading')}</h2>
			{channel.channelTargets.map(target => {
				const props = getTargetProps(target)
				if (!props) return null

				return <TargetCard key={target.id} target={target} {...props} />
			})}
		</div>
	)
}
