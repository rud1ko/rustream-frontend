import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type { StreamStore } from './stream.types'

const DEFAULT_STATE = {
	volume: 0,
	quality: 'auto' as const,
	isFullscreen: false,
	isPaused: false
}

export const streamStore = create(
	persist<StreamStore>(
		set => ({
			...DEFAULT_STATE,

			setVolume: volume => set({ volume }),

			setQuality: quality => set({ quality }),

			setIsFullscreen: isFullscreen => set({ isFullscreen }),

			setIsPaused: isPaused => set({ isPaused }),

			reset: () => set(DEFAULT_STATE)
		}),
		{
			name: 'stream-player',
			storage: createJSONStorage(() => localStorage),
			partialize: state => ({
				volume: state.volume,
				quality: state.quality,
				isFullscreen: false,
				isPaused: false,
				setVolume: state.setVolume,
				setQuality: state.setQuality,
				setIsFullscreen: state.setIsFullscreen,
				setIsPaused: state.setIsPaused,
				reset: state.reset
			})
		}
	)
)
