import type { ComponentType } from 'react'
import type { FigureProps } from './FigureFrame'
import { GluteBridgeFigure } from './GluteBridgeFigure'
import { ChinTuckFigure } from './ChinTuckFigure'
import { UpperTrapStretchFigure } from './UpperTrapStretchFigure'
import { BandPullApartFigure } from './BandPullApartFigure'
import { WallSlidesFigure } from './WallSlidesFigure'
import { ScapularPushUpFigure } from './ScapularPushUpFigure'
import { DoorwayPecStretchFigure } from './DoorwayPecStretchFigure'
import { CatCowFigure } from './CatCowFigure'
import { BirdDogFigure } from './BirdDogFigure'
import { DeadBugFigure } from './DeadBugFigure'

// Practice id -> its instructional figure. FIGURE_IDS feeds the integrity test.
export const FIGURES: Record<string, ComponentType<FigureProps>> = {
  glute_bridge: GluteBridgeFigure,
  chin_tuck: ChinTuckFigure,
  upper_trap_stretch: UpperTrapStretchFigure,
  band_pull_apart: BandPullApartFigure,
  wall_slides: WallSlidesFigure,
  scapular_push_up: ScapularPushUpFigure,
  doorway_pec_stretch: DoorwayPecStretchFigure,
  cat_cow: CatCowFigure,
  bird_dog: BirdDogFigure,
  dead_bug: DeadBugFigure,
}
export const FIGURE_IDS = Object.keys(FIGURES)
