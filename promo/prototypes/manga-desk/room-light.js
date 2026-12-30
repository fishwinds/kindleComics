// Coordinates are in the room: x runs along the shelves, +y is into the case, +z is up.
export const caseHeight = 1040;
export const caseDepth = width => width * .12;
export const windowDirection = {x:-.55, y:-1, z:.86};
export const lampPower = 2350000;
export function lampPosition(width) {
  return {x:-width/2-132, y:-415, z:1000};
}
