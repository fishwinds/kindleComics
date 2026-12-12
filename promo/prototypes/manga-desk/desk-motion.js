const gravity = 3400;

const dropStagger = 68;
export const dropDuration = 1650;

// Free fall until first contact, then two progressively smaller rebounds.
export function cardFall(elapsed, index) {
  const seconds = (elapsed - index * dropStagger) / 1000;
  const height = 790 + index * 13;
  const impact = Math.sqrt(2 * height / gravity);
  const side = index % 2 ? -1 : 1;
  if (seconds < impact) {
    const time = Math.max(0, seconds);
    const progress = time / impact;
    return {
      height: height - gravity * time ** 2 / 2,
      tilt: side * (.23 - .17 * progress),
      twist: side * .14 * (1 - progress),
      drift: side * 35 * (1 - progress),
    };
  }
  let sinceImpact = seconds - impact;
  let reboundSpeed = gravity * impact * .23;
  for (let bounce = 0; bounce < 2; bounce++) {
    const flight = 2 * reboundSpeed / gravity;
    if (sinceImpact < flight) {
      const progress = sinceImpact / flight;
      return {
        height: reboundSpeed * sinceImpact - gravity * sinceImpact ** 2 / 2,
        tilt: side * (bounce === 0 ? .06 * Math.cos(Math.PI * progress) : -.06 + .033 * progress),
        twist: 0,
        drift: 0,
      };
    }
    sinceImpact -= flight;
    reboundSpeed *= .28;
  }
  return { height: 0, tilt: side * -.027 * Math.max(0, 1 - sinceImpact / .085), twist: 0, drift: 0 };
}
