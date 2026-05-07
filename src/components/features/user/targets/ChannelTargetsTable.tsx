'use client'

import { ColumnDef } from '@tanstack/react-table'
import { MoreHorizontal, Trash } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { toast } from 'sonner'

import { Button } from '@/components/ui/common/Button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger
} from '@/components/ui/common/DropdownMenu'
import {
	DataTable,
	DataTableSkeleton
} from '@/components/ui/elements/DataTable'
import { Heading } from '@/components/ui/elements/Heading'

import {
	FindAllChannelTargetsByUserIdQuery,
	useFindAllChannelTargetsByUserIdQuery,
	useRemoveChannelTargetMutation
} from '@/graphql/generated/output'

import { useCurrent } from '@/hooks/useCurrent'

import { formatDate } from '@/utils/format-date'

import { VerifiedChannelAlert } from '../../sponsorship/plan/table/VerifiedChannelAlert'

import { CreateTargetForm } from './forms/CreateTargetForm'

export const ChannelTargetsTable = () => {
	const t = useTranslations('dashboard.targets')

	const { user } = useCurrent()

	const {
		data,
		loading: isLoadingTargets,
		refetch
	} = useFindAllChannelTargetsByUserIdQuery()

	const targets = data?.findAllChannelTargetsByUserId ?? []

	const targetsColumns: ColumnDef<
		FindAllChannelTargetsByUserIdQuery['findAllChannelTargetsByUserId'][0]
	>[] = [
		{
			accessorKey: 'createdAt',
			header: t('columns.date'),
			cell: ({ row }) => formatDate(row.original.createdAt)
		},
		{
			accessorKey: 'type',
			header: t('columns.type'),
			cell: ({ row }) => row.original.type
		},
		{
			accessorKey: 'value',
			header: t('columns.value'),
			cell: ({ row }) => row.original.value
		},
		{
			accessorKey: 'actions',
			header: t('columns.actions'),
			cell: ({ row }) => {
				const [remove, { loading: isLoadingRemove }] =
					// eslint-disable-next-line react-hooks/rules-of-hooks
					useRemoveChannelTargetMutation({
						onCompleted() {
							refetch()
							toast.success(t('columns.successMessage'))
						},
						onError() {
							toast.error(t('columns.errorMessage'))
						}
					})

				return (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant='ghost' className='size-8 p-0'>
								<MoreHorizontal className='size-4' />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent side='right'>
							<DropdownMenuItem
								onClick={() =>
									remove({
										variables: { targetId: row.original.id }
									})
								}
								className='text-red-500 focus:text-red-500'
								disabled={isLoadingRemove}
							>
								<Trash className='mr-2 size-4' />
								{t('columns.remove')}
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				)
			}
		}
	]

	return user?.isVerified ? (
		<div className='lg:px-10'>
			<div className='block items-center justify-between space-y-3 lg:flex lg:space-y-0'>
				<Heading
					title={t('header.heading')}
					description={t('header.description')}
					size='lg'
				/>
				<CreateTargetForm />
			</div>
			<div className='mt-5'>
				{isLoadingTargets ? (
					<DataTableSkeleton />
				) : (
					<DataTable columns={targetsColumns} data={targets} />
				)}
			</div>
		</div>
	) : (
		<VerifiedChannelAlert />
	)
}
