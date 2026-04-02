import { useCallback, useRef } from 'react'

import { chatStore } from '@/store/chat/chat.store'
import { stringToColor } from '@/utils/color'

export function useChat() {
	const replyTo = chatStore(state => state.replyTo)
	const setReplyTo = chatStore(state => state.setReplyTo)
	const clearReply = chatStore(state => state.clearReply)

	const colorsRef = useRef<Record<string, string>>({})

	const getUserColor = useCallback((username: string) => {
		if (!colorsRef.current[username]) {
			colorsRef.current[username] = stringToColor(username)
		}
		return colorsRef.current[username]
	}, [])

	return {
		replyTo,
		setReplyTo,
		clearReply,
		getUserColor
	}
}
