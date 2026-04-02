import { X } from 'lucide-react'
import { type ReactNode } from 'react'

import { cn } from '@/utils/tw-merge'

interface ChatAttentionProps {
	children: ReactNode
	className?: string
	onClose?: () => void
}

export function ChatAttention({
	children,
	className,
	onClose
}: ChatAttentionProps) {
	return (
		<div
			className={cn(
				'flex items-center justify-between rounded-md bg-input px-3 py-2 text-xs relative',
				className
			)}
		>
			<div className='min-w-0 flex-1'>{children}</div>
			{onClose && (
				<button
					type='button'
					onClick={onClose}
					className='flex-shrink-0 absolute right-[8px] top-[12px]'
				>
					<X />
				</button>
			)}
		</div>
	)
}
