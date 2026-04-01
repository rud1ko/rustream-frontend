import { useEffect } from 'react'

import {
	useClearSessionCookieMutation,
	useFindProfileQuery
} from '@/graphql/generated/output'

import { useAuth } from './useAuth'

export function useCurrent() {
	const { isAuthenticated, auth, exit } = useAuth()

	const { data, loading, refetch, error } = useFindProfileQuery()
	const [clear] = useClearSessionCookieMutation()

	useEffect(() => {
		if (data?.findProfile && !isAuthenticated) {
			auth()
		}
	}, [data, isAuthenticated, auth])

	useEffect(() => {
		if (error) {
			if (isAuthenticated) {
				clear()
			}
			exit()
		}
	}, [error, isAuthenticated, exit, clear])

	return {
		user: data?.findProfile,
		isLoadingProfile: loading,
		refetch
	}
}
