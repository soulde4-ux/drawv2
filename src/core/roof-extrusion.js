
export function extrudeWallsToRoof(walls) {
  return walls.map(w => ({
    x1: w.a.x,
    y1: w.a.y,
    x2: w.b.x,
    y2: w.b.y,
    height: 10
  }));
}
