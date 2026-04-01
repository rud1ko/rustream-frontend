'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Form } from '@/components/ui/common/Form'
import { Heading } from '@/components/ui/elements/Heading'
import {
	ToggleCard,
	ToggleCardSkeleton
} from '@/components/ui/elements/ToggleCard'

import {
	FindProfileDocument,
	useChangeChatSettingsMutation
} from '@/graphql/generated/output'

import { useCurrent } from '@/hooks/useCurrent'

import {
	type TypeChangeChatSettingsSchema,
	changeChatSettingsSchema
} from '@/schemas/chat/change-chat.settings.schema'

export function ChangeChatSettings() {
	const t = useTranslations('dashboard.chat')

	const { user, isLoadingProfile } = useCurrent()

	const form = useForm<TypeChangeChatSettingsSchema>({
		resolver: zodResolver(changeChatSettingsSchema),
		values: {
			isChatEnabled: user?.stream.isChatEnabled ?? false,
			isChatFollowersOnly: user?.stream.isChatFollowersOnly ?? false,
			isChatPremiumFollowersOnly:
				user?.stream.isChatPremiumFollowersOnly ?? false
		}
	})

	const [update] = useChangeChatSettingsMutation({
		refetchQueries: [FindProfileDocument],
		onCompleted() {
			toast.success(t('successMessage'))
		},
		onError() {
			toast.error(t('errorMessage'))
		}
	})

	const watchedValues = form.watch()

	function onChange(
		field: keyof TypeChangeChatSettingsSchema,
		value: boolean
	) {
		form.setValue(field, value)

		update({
			variables: {
				data: { ...form.getValues(), [field]: value }
			}
		})
	}

	return (
		<div className='lg:px-10'>
			<Heading
				title={t('header.heading')}
				description={t('header.description')}
				size='lg'
			/>
			<div className='mt-3 space-y-6'>
				{isLoadingProfile ? (
					Array.from({ length: 3 }).map((_, index) => (
						<ToggleCardSkeleton key={index} />
					))
				) : (
					<Form {...form}>
						<ToggleCard
							heading={t('isChatEnabled.heading')}
							description={t('isChatEnabled.description')}
							value={watchedValues.isChatEnabled}
							onChange={value => onChange('isChatEnabled', value)}
						/>
						<ToggleCard
							heading={t('isChatFollowersOnly.heading')}
							description={t('isChatFollowersOnly.description')}
							value={watchedValues.isChatFollowersOnly}
							onChange={value =>
								onChange('isChatFollowersOnly', value)
							}
						/>
						<ToggleCard
							heading={t('isChatPremiumFollowersOnly.heading')}
							description={t(
								'isChatPremiumFollowersOnly.description'
							)}
							isDisabled={!user?.isVerified}
							value={watchedValues.isChatPremiumFollowersOnly}
							onChange={value =>
								onChange('isChatPremiumFollowersOnly', value)
							}
						/>
					</Form>
				)}
			</div>
		</div>
	)
}
