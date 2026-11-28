export type WindowBounds = { left: number; top: number; width: number; height: number };

/** A compressed document centred on its source folder, without changing layout. */
export function folderWindowOrigin(folder: WindowBounds, window: WindowBounds) {
  return {
    x: folder.left + folder.width / 2 - (window.left + window.width / 2),
    y: folder.top + Math.min(folder.height, 120) / 2 - (window.top + window.height / 2),
    scaleX: Math.min(0.82, folder.width * 0.55 / Math.max(1, window.width)),
    scaleY: Math.min(0.18, folder.height * 0.32 / Math.max(1, window.height)),
  };
}