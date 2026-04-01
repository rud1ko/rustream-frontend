'use client'

import { useEffect } from 'react'

import { useConfig } from '@/hooks/useConfig'

export function ColorSwitcher() {
	const { theme } = useConfig()

	useEffect(() => {
		document.documentElement.classList.forEach(className => {
			if (className.match(/^theme.*/)) {
				document.documentElement.classList.remove(className)
			}
		})

		if (theme) {
			document.documentElement.classList.add(`theme-${theme}`)
		}
	}, [theme])

	return null
}
