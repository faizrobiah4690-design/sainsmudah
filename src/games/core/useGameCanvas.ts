import { useEffect, useRef, useState, type RefObject } from 'react';

export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 480;
export const MAX_DPR = 1.5;
const MAX_DT = 0.05;
const FIXED_STEP = 1 / 60;
const MAX_SUBSTEPS = 4;

export interface UseGameCanvasOptions {
  paused?: boolean;
  onUpdate: (dt: number, elapsed: number) => void;
  onDraw: (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    elapsed: number,
  ) => void;
  onAutoPause?: () => void;
}

export interface UseGameCanvasResult {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
  dpr: number;
  isAutoPaused: boolean;
}

export function useGameCanvas({
  paused = false,
  onUpdate,
  onDraw,
  onAutoPause,
}: UseGameCanvasOptions): UseGameCanvasResult {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const onUpdateRef = useRef(onUpdate);
  const onDrawRef = useRef(onDraw);
  const onAutoPauseRef = useRef(onAutoPause);
  const [dpr, setDpr] = useState(1);
  const [isAutoPaused, setIsAutoPaused] = useState(false);

  pausedRef.current = paused;
  onUpdateRef.current = onUpdate;
  onDrawRef.current = onDraw;
  onAutoPauseRef.current = onAutoPause;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = 0;
    let accumulator = 0;
    let elapsed = 0;
    let tabHidden = typeof document !== 'undefined' ? document.hidden : false;
    let windowBlurred = false;
    let disposed = false;

    const configureCanvas = () => {
      const nextDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const targetW = Math.round(GAME_WIDTH * nextDpr);
      const targetH = Math.round(GAME_HEIGHT * nextDpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(nextDpr, 0, 0, nextDpr, 0, 0);
      setDpr(nextDpr);
    };

    const drawFrame = () => {
      ctx.setTransform(
        Math.min(window.devicePixelRatio || 1, MAX_DPR),
        0,
        0,
        Math.min(window.devicePixelRatio || 1, MAX_DPR),
        0,
        0,
      );
      onDrawRef.current(ctx, GAME_WIDTH, GAME_HEIGHT, elapsed);
    };

    const loop = (now: number) => {
      if (disposed || tabHidden) {
        rafId = 0;
        return;
      }

      if (lastTime === 0) {
        lastTime = now;
      }
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = rawDt > 0 ? Math.min(rawDt, MAX_DT) : 0;

      const effectivePaused = pausedRef.current || windowBlurred;
      if (!effectivePaused) {
        accumulator = Math.min(accumulator + dt, FIXED_STEP * MAX_SUBSTEPS);
        let steps = 0;
        while (accumulator >= FIXED_STEP && steps < MAX_SUBSTEPS) {
          elapsed += FIXED_STEP;
          onUpdateRef.current(FIXED_STEP, elapsed);
          accumulator -= FIXED_STEP;
          steps += 1;
        }
      } else {
        accumulator = 0;
      }
      drawFrame();

      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (disposed || tabHidden || rafId !== 0) return;
      lastTime = 0;
      accumulator = 0;
      rafId = window.requestAnimationFrame(loop);
    };

    const handleVisibilityChange = () => {
      tabHidden = document.hidden;
      if (tabHidden) {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        setIsAutoPaused(true);
        onAutoPauseRef.current?.();
      } else {
        setIsAutoPaused(windowBlurred);
        lastTime = 0;
        accumulator = 0;
        startLoop();
      }
    };

    const handleBlur = () => {
      windowBlurred = true;
      accumulator = 0;
      setIsAutoPaused(true);
      onAutoPauseRef.current?.();
    };

    const handleFocus = () => {
      windowBlurred = false;
      setIsAutoPaused(tabHidden);
      lastTime = 0;
      accumulator = 0;
    };

    const handleResize = () => {
      configureCanvas();
      drawFrame();
    };

    configureCanvas();
    drawFrame();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('resize', handleResize);

    startLoop();

    return () => {
      disposed = true;
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('resize', handleResize);
      canvas.width = 0;
      canvas.height = 0;
    };
  }, []);

  return {
    canvasRef,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    dpr,
    isAutoPaused,
  };
}
