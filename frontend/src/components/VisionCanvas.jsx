import { useEffect, useRef } from 'react';

const DEFAULT_BOXES = [
  { x: 0.18, y: 0.45, w: 0.14, h: 0.18, label: 'Vehicle #104 • 94%', color: '#2878F0' },
  { x: 0.42, y: 0.38, w: 0.18, h: 0.24, label: 'High-Risk #108 • 91%', color: '#EF4444' },
  { x: 0.68, y: 0.52, w: 0.09, h: 0.14, label: 'Normal #112 • 88%', color: '#10B981' },
  { x: 0.30, y: 0.62, w: 0.12, h: 0.15, label: 'Speed Risk #115 • 86%', color: '#D97706' },
];

export function VisionCanvas({ active, boxes = DEFAULT_BOXES, tick = 0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || 640;
    canvas.height = canvas.offsetHeight || 360;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!active) return;

    boxes.forEach((b, idx) => {
      const drift = Math.sin(tick * 0.4 + idx) * 0.012;
      const x = Math.max(0.02, Math.min(0.82, b.x + drift)) * canvas.width;
      const y = b.y * canvas.height;
      const w = b.w * canvas.width;
      const h = b.h * canvas.height;

      ctx.strokeStyle = b.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);

      ctx.fillStyle = b.color;
      const labelWidth = Math.max(132, b.label.length * 7.2);
      ctx.fillRect(x, Math.max(0, y - 20), labelWidth, 20);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillText(b.label, x + 6, Math.max(14, y - 6));
    });
  }, [active, boxes, tick]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
