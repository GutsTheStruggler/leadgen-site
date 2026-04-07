/**
 * device.js — Runtime device/capability detection utilities.
 */

/**
 * True when the device is likely a phone or narrow-viewport tablet.
 * Used to skip Three.js initialisation on low-power devices.
 */
export const isMobile =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  ) || window.innerWidth < 768;

/**
 * True when the screen is high-DPI.
 * Used to decide whether to enable antialiasing in the WebGL renderer.
 */
export const isHighDPI = window.devicePixelRatio >= 2;
