import { zodResolver } from '@hookform/resolvers/zod'
import { SendHorizonal } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button } from '@/components/ui/common/Button'
import {
	Form,
	FormControl,
	FormField,
	FormItem
} from '@/components/ui/common/Form'
import { Textarea } from '@/components/ui/common/Textarea'
import { EmojiPicker } from '@/components/ui/elements/EmojiPicker'

import {
	type FindChannelByUsernameQuery,
	useSendChatMessageMutation
} from '@/graphql/generated/output'

import {
	type TypeSendMessageSchema,
	sendMessageSchema
} from '@/schemas/chat/send-message.schema'

import { ChatRulesDialog } from './ChatRulesDialog'

interface SendMessageFormProps {
	channel: FindChannelByUsernameQuery['findChannelByUsername']
	isDisabled: boolean
	isOwnerChannel: boolean
}

const CHAT_RULES_KEY = 'chat_rules_accepted'

function getRulesAccepted(username: string): boolean {
	if (typeof window === 'undefined') return false
	const data = localStorage.getItem(CHAT_RULES_KEY)
	if (!data) return false
	try {
		const parsed = JSON.parse(data) as Record<string, boolean>
		return parsed[username] === true
	} catch {
		return false
	}
}

function setRulesAccepted(username: string): void {
	const data = localStorage.getItem(CHAT_RULES_KEY)
	let parsed: Record<string, boolean> = {}
	try {
		if (data) parsed = JSON.parse(data)
	} catch {
		parsed = {}
	}
	parsed[username] = true
	localStorage.setItem(CHAT_RULES_KEY, JSON.stringify(parsed))
}

export function SendMessageForm({
	channel,
	isDisabled,
	isOwnerChannel
}: SendMessageFormProps) {
	const t = useTranslations('stream.chat.sendMessage')

	const [showRulesDialog, setShowRulesDialog] = useState(false)
	const [hasAcceptedRules, setHasAcceptedRules] = useState(true)

	useEffect(() => {
		if (isOwnerChannel) {
			setHasAcceptedRules(true)
		} else {
			setHasAcceptedRules(getRulesAccepted(channel.username))
		}
	}, [channel.username, isOwnerChannel])

	const handleInputFocus = useCallback(() => {
		if (!hasAcceptedRules && !isOwnerChannel) {
			setShowRulesDialog(true)
		}
	}, [hasAcceptedRules, isOwnerChannel])

	const handleAcceptRules = useCallback(() => {
		setRulesAccepted(channel.username)
		setHasAcceptedRules(true)
		setShowRulesDialog(false)
	}, [channel.username])

	const handleCloseRules = useCallback(() => {
		setShowRulesDialog(false)
	}, [])

	const form = useForm<TypeSendMessageSchema>({
		resolver: zodResolver(sendMessageSchema),
		defaultValues: {
			text: ''
		}
	})

	const [send, { loading: isLoadingSend }] = useSendChatMessageMutation({
		onError() {
			toast.error(t('errorMessage'))
		}
	})

	const { isValid } = form.formState

	function onSubmit(data: TypeSendMessageSchema) {
		send({
			variables: {
				data: {
					text: data.text,
					streamId: channel.stream.id
				}
			}
		})
		form.reset()
	}

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className='mt-3 flex items-center gap-x-4'
			>
				<FormField
					control={form.control}
					name='text'
					render={({ field }) => (
						<FormItem className='w-60'>
							<FormControl>
								<div className='relative'>
									<Textarea
										placeholder={t('placeholder')}
										rows={1}
										onFocus={handleInputFocus}
										onInput={e => {
											e.currentTarget.style.height =
												'auto'
											e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`
										}}
										onKeyDown={e => {
											if (
												e.key === 'Enter' &&
												!e.shiftKey
											) {
												e.preventDefault()
												form.handleSubmit(onSubmit)()
											}
										}}
										className='min-h-[40px] resize-none pr-8'
										disabled={isDisabled || isLoadingSend}
										{...field}
									/>
									<div className='absolute right-2 top-2 cursor-pointer'>
										<EmojiPicker
											onChange={(emoji: string) =>
												field.onChange(
													`${field.value} ${emoji}`
												)
											}
											isDisabled={
												isDisabled || isLoadingSend
											}
										/>
									</div>
								</div>
							</FormControl>
						</FormItem>
					)}
				/>
				<Button
					size='lgIcon'
					type='submit'
					disabled={isDisabled || !isValid || isLoadingSend}
				>
					<SendHorizonal className='size-4' />
				</Button>
			</form>
			<ChatRulesDialog
				isOpen={showRulesDialog}
				onAccept={handleAcceptRules}
				onClose={handleCloseRules}
			/>
		</Form>
	)
}
