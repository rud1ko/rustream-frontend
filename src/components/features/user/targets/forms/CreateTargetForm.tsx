'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button } from '@/components/ui/common/Button'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/common/Dialog'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel
} from '@/components/ui/common/Form'
import { Input } from '@/components/ui/common/Input'

import {
	useCreateChannelTargetMutation,
	useFindMySponsorshipPlansQuery
} from '@/graphql/generated/output'

import {
	TypeCreateTargetSchema,
	createTargetSchema
} from '@/schemas/target/create-target.schema'

export function CreateTargetForm() {
	const t = useTranslations('dashboard.targets.createForm')

	const [isOpen, setIsOpen] = useState(false)
	const { refetch } = useFindMySponsorshipPlansQuery()

	const form = useForm<TypeCreateTargetSchema>({
		resolver: zodResolver(createTargetSchema),
		defaultValues: {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			type: '' as any,
			value: 0
		}
	})

	const [create, { loading: isLoadingCreate }] =
		useCreateChannelTargetMutation({
			onCompleted() {
				setIsOpen(false)
				form.reset()
				refetch()
				toast.success(t('successMessage'))
			},
			onError() {
				toast.error(t('errorMessage'))
			}
		})

	const { isValid } = form.formState

	function onSubmit(data: TypeCreateTargetSchema) {
		create({ variables: { data } })
	}

	return (
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
			<DialogTrigger asChild>
				<Button>{t('trigger')}</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{t('heading')}</DialogTitle>
				</DialogHeader>
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className='space-y-6'
					>
						<FormField
							control={form.control}
							name='type'
							render={({ field }) => (
								<FormItem>
									<FormLabel>{t('typeLabel')}</FormLabel>
									<FormControl>
										<Input
											placeholder={t('typePlaceholder')}
											disabled={isLoadingCreate}
											{...field}
										/>
									</FormControl>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='value'
							render={({ field }) => (
								<FormItem>
									<FormLabel>{t('valueLabel')}</FormLabel>
									<FormControl>
										<Input
											placeholder={t('valueLabel')}
											type='number'
											disabled={isLoadingCreate}
											{...field}
										/>
									</FormControl>
								</FormItem>
							)}
						/>
						<div className='flex justify-end'>
							<Button disabled={!isValid || isLoadingCreate}>
								{t('submitButton')}
							</Button>
						</div>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	)
}
