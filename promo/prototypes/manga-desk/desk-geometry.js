// The mesh, camera and free exploration use the same tabletop in world units.
export const deskRightEdge = 6600;
export const deskFront = -495;
export const deskDepth = 10500;
export const elevation = 42 * Math.PI / 180;
const sin = Math.sin(elevation);
const cos = Math.cos(elevation);

// Intersect a viewfinder ray with the wood, relative to the camera's target.
export function deskPoint(x, y, distance) {
  const depth = y / (sin - y * cos / distance);
  const perspective = 1 + depth * cos / distance;
  return { x: x * perspective, y: depth, perspective };
}

export function explorationView(viewHeight, aspect, distance) {
  const inset = 14; // Keep the 12-unit front rim just outside the picture.
  const halfWidth = deskRightEdge - inset;
  // Only exceptionally wide or tall windows need a tighter field of view.
  // The back edge of the projected trapezoid is the widest part.
  const farLimit = Math.min(halfWidth / aspect, (deskDepth / 2 - inset) * sin);
  const height = Math.min(viewHeight, 2 * farLimit / (1 + farLimit * cos / (distance * sin)));
  const far = deskPoint(height * aspect / 2, height / 2, distance);
  const near = deskPoint(0, -height / 2, distance);
  return {
    height,
    xLimit: Math.max(0, halfWidth - far.x),
    minY: deskFront + inset - near.y,
    maxY: deskFront + deskDepth - inset - far.y,
  };
}
