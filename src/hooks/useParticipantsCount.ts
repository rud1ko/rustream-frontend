import { useParticipants } from '@livekit/components-react'

export const useParticipantsCount = () => {
	const participants = useParticipants()

	return participants.length - 1
}
