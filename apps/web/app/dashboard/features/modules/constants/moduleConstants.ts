/**
 * Module Feature Constants
 * Static values used throughout the modules feature
 */

/**
 * Threshold in pixels for drag-to-dismiss gesture
 * User must drag down this many pixels to close the sheet
 */
export const DRAG_THRESHOLD = 150;

/**
 * Screen width breakpoint for mobile devices (in pixels)
 * Below this width, mobile UI components are used
 */
export const MOBILE_BREAKPOINT = 640;

/**
 * Opacity fade distance for backdrop during drag
 * Backdrop fades out completely after dragging this many pixels
 */
export const BACKDROP_FADE_DISTANCE = 300;

/**
 * Duration of sheet open/close animation (in milliseconds)
 */
export const SHEET_ANIMATION_DURATION = 300;

/**
 * Maximum height of sheet as percentage of viewport
 * Prevents sheet from taking up entire screen on mobile
 */
export const MAX_SHEET_HEIGHT_VH = 90;
