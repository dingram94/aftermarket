export function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: "triangle" | "square" | "diamond",
  radius: number,
): void {
  ctx.beginPath();
  if (shape === "square") {
    ctx.rect(-radius, -radius, radius * 2, radius * 2);
  } else if (shape === "diamond") {
    ctx.moveTo(radius, 0);
    ctx.lineTo(0, radius);
    ctx.lineTo(-radius, 0);
    ctx.lineTo(0, -radius);
    ctx.closePath();
  } else {
    ctx.moveTo(radius, 0);
    ctx.lineTo(-radius * 0.7, radius * 0.75);
    ctx.lineTo(-radius * 0.7, -radius * 0.75);
    ctx.closePath();
  }
}
