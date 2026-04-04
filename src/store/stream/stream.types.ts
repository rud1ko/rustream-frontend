import type { QualityOption } from '@/components/features/stream/overview/player/QualityControl'

export interface StreamStore {
	volume: number
	quality: QualityOption
	isFullscreen: boolean
	isPaused: boolean
	setVolume: (volume: number) => void
	setQuality: (quality: QualityOption) => void
	setIsFullscreen: (isFullscreen: boolean) => void
	setIsPaused: (isPaused: boolean) => void
	reset: () => void
}
