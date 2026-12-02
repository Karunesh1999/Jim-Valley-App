import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Redo2, RotateCcw, Undo2 } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { useToast } from '@/contexts/ToastContext';
import { COLORING_TEMPLATES } from '@/data/kids';
import { cn } from '@/lib/utils';

const PALETTE = [
  { name: 'Rainbow Purple', hex: '#7655A5', bgClass: 'bg-rainbow-purple' },
  { name: 'Sky Blue', hex: '#69BDEB', bgClass: 'bg-sky-blue' },
  { name: 'Sunshine Yellow', hex: '#FFD45C', bgClass: 'bg-sunshine-yellow' },
  { name: 'Coral', hex: '#FF887C', bgClass: 'bg-coral' },
  { name: 'Mint Green', hex: '#91D8B1', bgClass: 'bg-mint-green' },
];

export function ColoringCanvasPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { showToast } = useToast();

  const [selectedTemplateId, setSelectedTemplateId] = useState(COLORING_TEMPLATES[0].id);
  const [color, setColor] = useState('#7655A5');
  const [brushSize, setBrushSize] = useState(18);
  const [erasing, setErasing] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const template =
    COLORING_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? COLORING_TEMPLATES[0];

  const pushSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIndex + 1);
      return [...sliced, dataUrl];
    });
    setHistoryIndex((prev) => prev + 1);
  }, [historyIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width || 350;
    canvas.height = rect.height || 350;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    const blank = canvas.toDataURL('image/png');
    setHistory([blank]);
    setHistoryIndex(0);
  }, [selectedTemplateId]);

  const restoreSnapshot = (dataUrl: string) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const img = new window.Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = dataUrl;
  };

  const handleUndo = () => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    restoreSnapshot(history[nextIdx]);
  };

  const handleRedo = () => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    restoreSnapshot(history[nextIdx]);
  };

  const handleReset = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pushSnapshot();
    showToast('Canvas cleared', 'info');
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Composite the outline + user drawing onto an export canvas
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFCF7';
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

    const outlineImg = new window.Image();
    outlineImg.crossOrigin = 'anonymous';
    outlineImg.onload = () => {
      ctx.drawImage(outlineImg, 0, 0, exportCanvas.width, exportCanvas.height);
      ctx.globalAlpha = 0.75;
      ctx.drawImage(canvas, 0, 0);
      const link = document.createElement('a');
      link.download = `${template.id}-artwork.png`;
      link.href = exportCanvas.toDataURL('image/png');
      link.click();
      showToast('Artwork saved!');
    };
    outlineImg.src = template.outlineImage;
  };

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;
    ctx.globalCompositeOperation = erasing ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.lineTo(p.x + 0.01, p.y + 0.01);
    ctx.stroke();
    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const p = getPoint(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    pushSnapshot();
  };

  return (
    <AppShell
      surface="rainbow-planet"
      showBottomNav={false}
      customHeader={
        <ContextualHeader
          title={template.title}
          backTo="/rainbow-planet/kids-zone"
          backLabel="Back to Kids Zone"
          variant="rainbow-planet"
          centered
          rightSlot={
            <button
              type="button"
              onClick={handleSave}
              className="px-lg py-xs rounded-full bg-rainbow-purple text-on-rainbow-purple font-label text-label-md shrink-0"
            >
              Save Art
            </button>
          }
        />
      }
    >
      <main className="flex-1 px-xl py-xl flex flex-col gap-xl">
        {/* Drawing Template Selector */}
        <div className="flex items-center gap-sm overflow-x-auto pb-xs">
          {COLORING_TEMPLATES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedTemplateId(item.id)}
              className={cn(
                'px-md py-xs rounded-full font-label text-label-md shrink-0 transition-colors',
                item.id === selectedTemplateId
                  ? 'bg-rainbow-purple text-on-rainbow-purple'
                  : 'bg-soft-lavender text-rainbow-purple'
              )}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Coloring Surface */}
        <div className="relative w-full aspect-square rounded-xl overflow-hidden border-2 border-lavender-border bg-rp-warm-white">
          <img
            src={template.outlineImage}
            alt={`${template.title} Coloring Outline`}
            className="w-full h-full object-contain pointer-events-none select-none"
          />
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="absolute inset-0 w-full h-full touch-none opacity-75 cursor-crosshair"
          />
        </div>

        {/* Color Palette */}
        <section className="flex flex-col gap-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Pick a Color
          </span>
          <div className="flex items-center justify-between gap-sm">
            {PALETTE.map((swatch) => {
              const active = !erasing && color === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  aria-label={swatch.name}
                  onClick={() => {
                    setErasing(false);
                    setColor(swatch.hex);
                  }}
                  className={cn(
                    'w-11 h-11 rounded-full transition-transform',
                    swatch.bgClass,
                    active
                      ? 'border-2 border-deep-charcoal scale-105'
                      : 'border border-lavender-border'
                  )}
                />
              );
            })}
            <button
              type="button"
              onClick={() => setErasing(true)}
              aria-label="Eraser"
              className={cn(
                'w-11 h-11 rounded-full bg-rp-warm-white flex items-center justify-center text-deep-charcoal',
                erasing ? 'border-2 border-deep-charcoal' : 'border border-lavender-border'
              )}
            >
              <Eraser className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Brush Size & Actions */}
        <section className="flex items-center justify-between gap-sm bg-soft-lavender rounded-xl p-md flex-wrap">
          <div className="flex items-center gap-sm">
            <button
              type="button"
              onClick={() => setBrushSize(8)}
              aria-label="Small Brush"
              className={cn(
                'px-md py-xs rounded-full font-label text-label-md',
                brushSize === 8
                  ? 'bg-rainbow-purple text-on-rainbow-purple'
                  : 'bg-rp-warm-white text-rainbow-purple'
              )}
            >
              Small
            </button>
            <button
              type="button"
              onClick={() => setBrushSize(18)}
              aria-label="Large Brush"
              className={cn(
                'px-md py-xs rounded-full font-label text-label-md',
                brushSize === 18
                  ? 'bg-rainbow-purple text-on-rainbow-purple'
                  : 'bg-rp-warm-white text-rainbow-purple'
              )}
            >
              Big
            </button>
          </div>

          <div className="flex items-center gap-xs">
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              aria-label="Undo"
              className="w-9 h-9 rounded-full bg-rp-warm-white text-deep-charcoal flex items-center justify-center disabled:opacity-40"
            >
              <Undo2 className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              aria-label="Redo"
              className="w-9 h-9 rounded-full bg-rp-warm-white text-deep-charcoal flex items-center justify-center disabled:opacity-40"
            >
              <Redo2 className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-rp-warm-white text-deep-charcoal font-label text-label-md"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
