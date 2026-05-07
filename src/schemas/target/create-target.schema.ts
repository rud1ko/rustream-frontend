import { ChannelTargetType } from '@/graphql/generated/output'
import { z } from 'zod'

export const createTargetSchema = z.object({
	type: z.nativeEnum(ChannelTargetType),
	value: z.coerce.number().positive()
})

export type TypeCreateTargetSchema = z.infer<typeof createTargetSchema>
