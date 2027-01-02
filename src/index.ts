import type { TpPlugin } from '@tweakpane/core'
import { ButtonGridBladePlugin } from './button-grid/plugin'
import { CubicBezierBladePlugin } from './cubic-bezier/plugin'
import { FpsGraphBladePlugin } from './fps-graph/plugin'
import { IntervalInputPlugin } from './interval/plugin'
import { RadioGridBladePlugin } from './radio-grid/blade-plugin'
import {
	RadioGridBooleanInputPlugin,
	RadioGridNumberInputPlugin,
	RadioGridStringInputPlugin,
} from './radio-grid/input-plugin'
import pluginCss from './styles/plugin.scss?inline'

export const id = 'essentials'
// Re-exporting the ?inline import with export…from makes tsdown split the CSS into a separate chunk, so the bundled builds would no longer be single files.
// eslint-disable-next-line unicorn/prefer-export-from
export const css = pluginCss
export const plugins: TpPlugin[] = [
	ButtonGridBladePlugin,
	CubicBezierBladePlugin,
	FpsGraphBladePlugin,
	IntervalInputPlugin,
	RadioGridBladePlugin,
	RadioGridBooleanInputPlugin,
	RadioGridNumberInputPlugin,
	RadioGridStringInputPlugin,
]

export * from './button-grid/api/button-cell'
export * from './button-grid/api/button-grid'
export * from './button-grid/api/tp-button-grid-event'
export * from './button-grid/controller/button-grid'
export type { ButtonGridBladeParams } from './button-grid/plugin'

export * from './cubic-bezier/api/cubic-bezier'
export * from './cubic-bezier/controller/cubic-bezier'
export * from './cubic-bezier/controller/cubic-bezier-graph'
export * from './cubic-bezier/controller/cubic-bezier-picker'
export * from './cubic-bezier/model/cubic-bezier'
export type { CubicBezierBladeParams } from './cubic-bezier/plugin'
export * from './cubic-bezier/view/cubic-bezier'
export * from './cubic-bezier/view/cubic-bezier-graph'
export * from './cubic-bezier/view/cubic-bezier-picker'
export * from './cubic-bezier/view/cubic-bezier-preview'

export * from './fps-graph/api/fps-graph'
export * from './fps-graph/controller/fps-graph'
export * from './fps-graph/model/stopwatch'
export type { FpsGraphBladeParams } from './fps-graph/plugin'
export * from './fps-graph/view/fps'

export * from './interval/constraint/interval'
export * from './interval/controller/range-slider'
export * from './interval/controller/range-slider-text'
export * from './interval/model/interval'
export type { IntervalInputParams } from './interval/plugin'
export * from './interval/view/range-slider'
export * from './interval/view/range-slider-text'

export * from './radio-grid/api/radio-cell-api'
export * from './radio-grid/api/radio-grid'
export * from './radio-grid/api/tp-radio-grid-event'
export type { RadioGridBladeParams } from './radio-grid/blade-plugin'
export * from './radio-grid/controller/radio'
export * from './radio-grid/controller/radio-grid'
export type { RadioGridInputParams } from './radio-grid/input-plugin'
export * from './radio-grid/view/radio'
