export function getElapsedSeconds(startedAt: string | null): number {
	if (!startedAt) return 0
	const start = new Date(startedAt).getTime()
	const now = Date.now()
	return Math.floor((now - start) / 1000)
}
