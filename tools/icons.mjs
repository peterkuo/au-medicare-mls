// Custom minimalist stepped-cliff + break-even bar icon for au-medicare-mls (#f5f3ec + #d9a441 on #275a4a).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.044;
  const dotR = n * 0.056;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // 3-tier stepped MLS staircase: base 0 -> step T1 -> step T2 -> step T3
      const s0 = distToSegment(u, v, n * 0.16, n * 0.76, n * 0.38, n * 0.76);
      const s1v = distToSegment(u, v, n * 0.38, n * 0.76, n * 0.38, n * 0.58);
      const s1h = distToSegment(u, v, n * 0.38, n * 0.58, n * 0.58, n * 0.52);
      const s2v = distToSegment(u, v, n * 0.58, n * 0.52, n * 0.58, n * 0.38);
      const s2h = distToSegment(u, v, n * 0.58, n * 0.38, n * 0.84, n * 0.24);
      // Horizontal private-cover break-even bar
      const dBar = distToSegment(u, v, n * 0.16, n * 0.48, n * 0.84, n * 0.48);
      const dot = Math.hypot(u - n * 0.58, v - n * 0.48);
      const isSteps = Math.min(s0, s1v, s1h, s2v, s2h) < stroke;
      const isBar = dBar < stroke * 0.65;
      const isDot = dot < dotR;
      const color = isDot || isBar ? 0xd9a441 : isSteps ? 0xf5f3ec : 0x275a4a;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
