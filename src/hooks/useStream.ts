import { streamStore } from '@/store/stream/stream.store'

export function useStream() {
	const volume = streamStore(state => state.volume)
	const quality = streamStore(state => state.quality)
	const isFullscreen = streamStore(state => state.isFullscreen)
	const isPaused = streamStore(state => state.isPaused)
	const setVolume = streamStore(state => state.setVolume)
	const setQuality = streamStore(state => state.setQuality)
	const setIsFullscreen = streamStore(state => state.setIsFullscreen)
	const setIsPaused = streamStore(state => state.setIsPaused)
	const reset = streamStore(state => state.reset)

	return {
		volume,
		quality,
		isFullscreen,
		isPaused,
		setVolume,
		setQuality,
		setIsFullscreen,
		setIsPaused,
		reset
	}
}
