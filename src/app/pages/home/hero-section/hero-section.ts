import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { LanguageService } from '../../../i18n/language.service';

interface NeonTube {
  points: Array<{ x: number; y: number }>;
  color: string;
  width: number;
  phase: number;
  speed: number;
  pulse: number;
  drift: number;
}

@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection implements AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  @ViewChild('motionCanvas') private canvasRef?: ElementRef<HTMLCanvasElement>;

  private readonly archReadoutKey = signal(
    'Hover any architecture node above to inspect layer responsibilities.'
  );
  readonly archReadout = computed(() => this.t(this.archReadoutKey()));
  private frameId = 0;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private time = 0;
  private tubes: NeonTube[] = [];
  private isVisible = true;
  private isPageVisible = true;
  private prefersReduced = false;
  private resizeTimer = 0;

  setArchReadout(infoKey: string): void {
    this.archReadoutKey.set(infoKey);
  }

  ngAfterViewInit(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) {
      return;
    }

    this.prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.resize(canvas);
    this.seedTubes();
    this.drawFrame(canvas, 0);

    if (this.prefersReduced) {
      return;
    }

    const onResize = () => {
      window.clearTimeout(this.resizeTimer);
      this.resizeTimer = window.setTimeout(() => {
        this.resize(canvas);
        this.seedTubes();
        this.drawFrame(canvas, this.time);
      }, 120);
    };

    const onVisibility = () => {
      this.isPageVisible = !document.hidden;
      this.syncAnimation(canvas);
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          this.isVisible = entries[0]?.isIntersecting ?? true;
          this.syncAnimation(canvas);
        },
        { threshold: 0.05 }
      );
      observer.observe(this.hostRef.nativeElement);
    } else {
      this.startAnimation(canvas);
    }

    this.destroyRef.onDestroy(() => {
      this.stopAnimation();
      window.clearTimeout(this.resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      observer?.disconnect();
    });
  }

  private syncAnimation(canvas: HTMLCanvasElement): void {
    if (this.prefersReduced) return;
    if (this.isVisible && this.isPageVisible) this.startAnimation(canvas);
    else this.stopAnimation();
  }

  private startAnimation(canvas: HTMLCanvasElement): void {
    if (this.frameId) return;
    const minFrameMs = window.innerWidth < 768 ? 1000 / 30 : 1000 / 60;
    let last = 0;
    const animate = (now: number) => {
      if (!this.isVisible || !this.isPageVisible || this.prefersReduced) {
        this.frameId = 0;
        return;
      }
      if (now - last < minFrameMs) {
        this.frameId = window.requestAnimationFrame(animate);
        return;
      }
      last = now;
      this.time += 0.01;
      this.drawFrame(canvas, this.time);
      this.frameId = window.requestAnimationFrame(animate);
    };
    this.frameId = window.requestAnimationFrame(animate);
  }

  private stopAnimation(): void {
    if (!this.frameId) return;
    window.cancelAnimationFrame(this.frameId);
    this.frameId = 0;
  }

  private resize(canvas: HTMLCanvasElement): void {
    const parent = canvas.parentElement;
    if (!parent) {
      return;
    }
    const rect = parent.getBoundingClientRect();
    this.width = Math.max(320, Math.floor(rect.width));
    this.height = Math.max(420, Math.floor(rect.height));
    const isSmallScreen = window.innerWidth < 768;
    this.dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1 : 1.5);
    canvas.width = Math.floor(this.width * this.dpr);
    canvas.height = Math.floor(this.height * this.dpr);
    canvas.style.width = `${this.width}px`;
    canvas.style.height = `${this.height}px`;
  }

  private seedTubes(): void {
    const w = this.width;
    const h = this.height;
    this.tubes.length = 0;

    this.tubes.push(
      {
        color: '#36C6B0',
        width: 3,
        phase: 0,
        speed: 0.7,
        pulse: 0.18,
        drift: 18,
        points: [
          { x: w * 0.05, y: h * 0.22 },
          { x: w * 0.22, y: h * 0.22 },
          { x: w * 0.28, y: h * 0.36 },
          { x: w * 0.45, y: h * 0.36 },
          { x: w * 0.52, y: h * 0.18 },
          { x: w * 0.72, y: h * 0.18 },
        ],
      },
      {
        color: '#52D8C2',
        width: 2.5,
        phase: 1.2,
        speed: 0.55,
        pulse: 0.14,
        drift: 14,
        points: [
          { x: w * 0.78, y: h * 0.12 },
          { x: w * 0.78, y: h * 0.34 },
          { x: w * 0.62, y: h * 0.42 },
          { x: w * 0.62, y: h * 0.62 },
          { x: w * 0.86, y: h * 0.72 },
        ],
      },
      {
        color: '#E7B66D',
        width: 2.5,
        phase: 2.1,
        speed: 0.6,
        pulse: 0.12,
        drift: 12,
        points: [
          { x: w * 0.1, y: h * 0.78 },
          { x: w * 0.28, y: h * 0.78 },
          { x: w * 0.34, y: h * 0.62 },
          { x: w * 0.52, y: h * 0.62 },
          { x: w * 0.58, y: h * 0.8 },
          { x: w * 0.74, y: h * 0.8 },
        ],
      },
      {
        color: '#36C6B0',
        width: 2,
        phase: 0.6,
        speed: 0.45,
        pulse: 0.1,
        drift: 10,
        points: [
          { x: w * 0.18, y: h * 0.1 },
          { x: w * 0.18, y: h * 0.42 },
          { x: w * 0.08, y: h * 0.52 },
          { x: w * 0.08, y: h * 0.7 },
        ],
      },
      {
        color: '#7EE7D8',
        width: 2,
        phase: 1.8,
        speed: 0.5,
        pulse: 0.1,
        drift: 16,
        points: [
          { x: w * 0.88, y: h * 0.28 },
          { x: w * 0.7, y: h * 0.28 },
          { x: w * 0.64, y: h * 0.48 },
          { x: w * 0.46, y: h * 0.48 },
          { x: w * 0.4, y: h * 0.32 },
        ],
      }
    );
  }

  private drawFrame(canvas: HTMLCanvasElement, t: number): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const w = this.width;
    const h = this.height;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    this.drawAmbient(ctx, w, h, t);
    this.drawGrid(ctx, w, h);

    for (const tube of this.tubes) {
      this.drawTube(ctx, tube, t);
    }

    this.drawNodes(ctx, t);
  }

  private drawAmbient(ctx: CanvasRenderingContext2D, w: number, h: number, t: number): void {
    const g1 = ctx.createRadialGradient(w * 0.72, h * 0.28, 20, w * 0.72, h * 0.28, w * 0.35);
    g1.addColorStop(0, 'rgba(54, 198, 176, 0.10)');
    g1.addColorStop(1, 'rgba(54, 198, 176, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    const g2 = ctx.createRadialGradient(w * 0.2, h * 0.72, 20, w * 0.2, h * 0.72, w * 0.28);
    g2.addColorStop(0, `rgba(231, 182, 109, ${0.05 + Math.sin(t * 0.8) * 0.015})`);
    g2.addColorStop(1, 'rgba(231, 182, 109, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);
  }

  private drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    ctx.save();
    ctx.strokeStyle = 'rgba(137, 150, 159, 0.06)';
    ctx.lineWidth = 1;
    const gap = 64;
    for (let x = 0; x <= w; x += gap) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += gap) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawTube(ctx: CanvasRenderingContext2D, tube: NeonTube, t: number): void {
    const points = tube.points.map((p, i) => ({
      x: p.x + Math.sin(t * tube.speed + tube.phase + i * 0.6) * tube.drift,
      y: p.y + Math.cos(t * tube.speed * 0.8 + tube.phase + i * 0.4) * (tube.drift * 0.55),
    }));

    if (points.length < 2) {
      return;
    }

    const pulse = 0.72 + (Math.sin(t * 1.6 + tube.phase) * 0.5 + 0.5) * tube.pulse;
    const flicker = 0.92 + Math.sin(t * 8 + tube.phase) * 0.03;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // outer glow
    ctx.shadowColor = tube.color;
    ctx.shadowBlur = 14;
    ctx.strokeStyle = this.withAlpha(tube.color, 0.16 * pulse * flicker);
    ctx.lineWidth = tube.width + 7;
    this.strokePath(ctx, points);

    // mid glow
    ctx.shadowBlur = 7;
    ctx.strokeStyle = this.withAlpha(tube.color, 0.32 * pulse * flicker);
    ctx.lineWidth = tube.width + 3;
    this.strokePath(ctx, points);

    // core tube
    ctx.shadowBlur = 4;
    ctx.strokeStyle = this.withAlpha(tube.color, 0.85 * pulse);
    ctx.lineWidth = tube.width;
    this.strokePath(ctx, points);

    // hot center
    ctx.shadowBlur = 0;
    ctx.strokeStyle = this.withAlpha('#FFFFFF', 0.32 * pulse);
    ctx.lineWidth = Math.max(1, tube.width * 0.35);
    this.strokePath(ctx, points);

    ctx.restore();
  }

  private strokePath(ctx: CanvasRenderingContext2D, points: Array<{ x: number; y: number }>): void {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const mx = (prev.x + curr.x) / 2;
      const my = (prev.y + curr.y) / 2;
      ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
  }

  private drawNodes(ctx: CanvasRenderingContext2D, t: number): void {
    for (const tube of this.tubes) {
      for (let i = 0; i < tube.points.length; i++) {
        const p = tube.points[i];
        const x = p.x + Math.sin(t * tube.speed + tube.phase + i * 0.6) * tube.drift;
        const y = p.y + Math.cos(t * tube.speed * 0.8 + tube.phase + i * 0.4) * (tube.drift * 0.55);
        const pulse = 0.6 + (Math.sin(t * 1.8 + tube.phase + i) * 0.5 + 0.5) * 0.4;

        ctx.save();
        ctx.shadowColor = tube.color;
        ctx.shadowBlur = 16;
        ctx.fillStyle = this.withAlpha(tube.color, 0.18 * pulse);
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 6;
        ctx.fillStyle = this.withAlpha(tube.color, 0.9 * pulse);
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.fillStyle = this.withAlpha('#FFFFFF', 0.7 * pulse);
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  private withAlpha(hex: string, alpha: number): string {
    const clean = hex.replace('#', '');
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
}
