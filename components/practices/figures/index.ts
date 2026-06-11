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
import { LevatorScapulaeStretchFigure } from './LevatorScapulaeStretchFigure'
import { JawReleaseMassageFigure } from './JawReleaseMassageFigure'
import { NeckIsometricsFigure } from './NeckIsometricsFigure'
import { BandExternalRotationFigure } from './BandExternalRotationFigure'
import { PendulumSwingFigure } from './PendulumSwingFigure'
import { SleeperStretchFigure } from './SleeperStretchFigure'
import { WristExtensorStretchFigure } from './WristExtensorStretchFigure'
import { WristFlexorStretchFigure } from './WristFlexorStretchFigure'
import { EccentricWristCurlFigure } from './EccentricWristCurlFigure'
import { ForearmBallReleaseFigure } from './ForearmBallReleaseFigure'
import { ChildsPoseFigure } from './ChildsPoseFigure'
import { McGillCurlUpFigure } from './McGillCurlUpFigure'
import { ThoracicRollerExtensionFigure } from './ThoracicRollerExtensionFigure'
import { DiaphragmaticBreathingFigure } from './DiaphragmaticBreathingFigure'
import { HipFlexorStretchFigure } from './HipFlexorStretchFigure'
import { FigureFourStretchFigure } from './FigureFourStretchFigure'
import { ClamshellFigure } from './ClamshellFigure'
import { SideLyingAbductionFigure } from './SideLyingAbductionFigure'
import { AdductorRockBackFigure } from './AdductorRockBackFigure'
import { GluteFoamRollFigure } from './GluteFoamRollFigure'
import { StandingQuadStretchFigure } from './StandingQuadStretchFigure'
import { StrapHamstringStretchFigure } from './StrapHamstringStretchFigure'
import { TerminalKneeExtensionFigure } from './TerminalKneeExtensionFigure'
import { WallSitFigure } from './WallSitFigure'
import { WallCalfStretchFigure } from './WallCalfStretchFigure'
import { EccentricHeelDropFigure } from './EccentricHeelDropFigure'
import { PlantarBallRollFigure } from './PlantarBallRollFigure'
import { ShortFootToeYogaFigure } from './ShortFootToeYogaFigure'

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
  levator_scapulae_stretch: LevatorScapulaeStretchFigure,
  jaw_release_massage: JawReleaseMassageFigure,
  neck_isometrics: NeckIsometricsFigure,
  band_external_rotation: BandExternalRotationFigure,
  pendulum_swing: PendulumSwingFigure,
  sleeper_stretch: SleeperStretchFigure,
  wrist_extensor_stretch: WristExtensorStretchFigure,
  wrist_flexor_stretch: WristFlexorStretchFigure,
  eccentric_wrist_curl: EccentricWristCurlFigure,
  forearm_ball_release: ForearmBallReleaseFigure,
  childs_pose: ChildsPoseFigure,
  mcgill_curl_up: McGillCurlUpFigure,
  thoracic_roller_extension: ThoracicRollerExtensionFigure,
  diaphragmatic_breathing: DiaphragmaticBreathingFigure,
  hip_flexor_stretch: HipFlexorStretchFigure,
  figure_four_stretch: FigureFourStretchFigure,
  clamshell: ClamshellFigure,
  side_lying_abduction: SideLyingAbductionFigure,
  adductor_rock_back: AdductorRockBackFigure,
  glute_foam_roll: GluteFoamRollFigure,
  standing_quad_stretch: StandingQuadStretchFigure,
  strap_hamstring_stretch: StrapHamstringStretchFigure,
  terminal_knee_extension: TerminalKneeExtensionFigure,
  wall_sit: WallSitFigure,
  wall_calf_stretch: WallCalfStretchFigure,
  eccentric_heel_drop: EccentricHeelDropFigure,
  plantar_ball_roll: PlantarBallRollFigure,
  short_foot_toe_yoga: ShortFootToeYogaFigure,
}
export const FIGURE_IDS = Object.keys(FIGURES)
