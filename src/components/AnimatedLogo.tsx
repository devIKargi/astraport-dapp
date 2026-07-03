'use client';

import { useEffect, useRef } from 'react';

// Complete Particle interface with update method defined upfront
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  update: () => void;
}

const AnimatedLogo = ({ className = '' }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Get canvas and context FIRST with null checks - all code runs inside this block
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // EVERYTHING below this line has guaranteed non-null ctx and canvas!
    const width = 200;
    const height = 60;
    canvas.width = width;
    canvas.height = height;
    
    const timeline = {
      fadeInStart: 0,
      aAppear: 200,
      pReveal: 600,
      swooshDraw: 1000,
      starSparkle: 1400,
      highlightSweep: 1600,
      textFadeIn: 1800,
      mainSequenceEnd: 3000,
      idleStart: 3000
    };

    const startTime = Date.now();
    const particles: Particle[] = [];
    
    // Create particles with proper update method implementation
    for (let i = 0; i < 15; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.1,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.3 + 0.1,
        update() {
          this.x += this.vx;
          this.y += this.vy;
          if (this.x < 0) this.x = width;
          if (this.x > width) this.x = 0;
          if (this.y < 0) this.y = height;
          if (this.y > height) this.y = 0;
        }
      });
    }

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    let animationId: number;
    const animate = () => {
      const elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(18, 198, 178, ${p.opacity})`;
        ctx.fill();
      });

      if (elapsed < timeline.mainSequenceEnd) {
        const progress = elapsed / timeline.mainSequenceEnd;
        const scale = 0.95 + easeOutCubic(progress) * 0.05;
        const opacity = Math.min(1, easeOutCubic(elapsed / 500));
        
        ctx.save();
        ctx.translate(width / 2, height / 2);
        ctx.scale(scale, scale);
        ctx.globalAlpha = opacity;

        if (elapsed > timeline.aAppear) {
          const aProgress = Math.min(1, (elapsed - timeline.aAppear) / 400);
          const aY = 8 * (1 - easeOutCubic(aProgress));
          ctx.fillStyle = '#0F2747';
          ctx.beginPath();
          ctx.moveTo(-60, 15 - aY);
          ctx.lineTo(-45, -15 - aY);
          ctx.lineTo(-30, 15 - aY);
          ctx.lineTo(-35, 15 - aY);
          ctx.lineTo(-45, -5 - aY);
          ctx.lineTo(-55, 15 - aY);
          ctx.closePath();
          ctx.fill();
        }

        if (elapsed > timeline.pReveal) {
          const pProgress = Math.min(1, (elapsed - timeline.pReveal) / 400);
          const pClipWidth = 30 * easeInOutCubic(pProgress);
          ctx.save();
          ctx.beginPath();
          ctx.rect(-25, -15, pClipWidth, 30);
          ctx.clip();
          
          const gradient = ctx.createLinearGradient(-25, 0, 5, 0);
          gradient.addColorStop(0, '#0F2747');
          gradient.addColorStop(1, '#12C6B2');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.moveTo(-25, 15);
          ctx.lineTo(-25, -15);
          ctx.lineTo(-5, -15);
          ctx.quadraticCurveTo(5, -15, 5, -5);
          ctx.quadraticCurveTo(5, 2, -5, 2);
          ctx.lineTo(-5, 2);
          ctx.lineTo(-5, 15);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        if (elapsed > timeline.swooshDraw) {
          const swooshProgress = Math.min(1, (elapsed - timeline.swooshDraw) / 400);
          ctx.strokeStyle = '#12C6B2';
          ctx.lineWidth = 2;
          const startX = -70, startY = 5;
          const endX = 20, endY = -10;
          const currentX = startX + (endX - startX) * easeInOutCubic(swooshProgress);
          const currentY = startY + (endY - startY) * easeInOutCubic(swooshProgress);
          ctx.moveTo(startX, startY);
          ctx.bezierCurveTo(-30, 20, 0, 5, currentX, currentY);
          ctx.stroke();

          if (swooshProgress > 0.1) {
            for (let i = 0; i < 3; i++) {
              const trailProgress = Math.max(0, swooshProgress - i * 0.05);
              const tx = startX + (endX - startX) * trailProgress;
              const ty = startY + (endY - startY) * trailProgress;
              ctx.beginPath();
              ctx.arc(tx, ty, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(18, 198, 178, ${0.5 - i * 0.15})`;
              ctx.fill();
            }
          }
        }

        if (elapsed > timeline.starSparkle) {
          const starProgress = Math.min(1, (elapsed - timeline.starSparkle) / 300);
          const starScale = 0.5 + easeOutCubic(starProgress) * 0.5;
          ctx.save();
          ctx.translate(15, -8);
          ctx.scale(starScale, starScale);
          ctx.fillStyle = '#12C6B2';
          ctx.shadowColor = '#12C6B2';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
            const x = Math.cos(angle) * 4;
            const y = Math.sin(angle) * 4;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        if (elapsed > timeline.highlightSweep) {
          const highlightProgress = Math.min(1, (elapsed - timeline.highlightSweep) / 500);
          const hx = -70 + (90 * easeInOutCubic(highlightProgress));
          const gradient = ctx.createLinearGradient(hx - 20, -20, hx + 20, 20);
          gradient.addColorStop(0, 'rgba(255,255,255,0)');
          gradient.addColorStop(0.5, 'rgba(255,255,255,0.15)');
          gradient.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = gradient;
          ctx.fillRect(hx - 30, -20, 60, 40);
        }

        if (elapsed > timeline.textFadeIn) {
          const textProgress = Math.min(1, (elapsed - timeline.textFadeIn) / 600);
          const letterSpacing = 3 * (1 - easeOutCubic(textProgress));
          ctx.save();
          ctx.globalAlpha *= easeOutCubic(textProgress);
          ctx.fillStyle = '#0F2747';
          ctx.font = 'bold 18px Inter, system-ui, sans-serif';
          let textX = 30;
          for (const char of 'AstraPort') {
            ctx.fillText(char, textX, 8);
            textX += ctx.measureText(char).width + letterSpacing;
          }
          ctx.restore();
        }
        ctx.restore();
      } else {
        const idleElapsed = elapsed - timeline.idleStart;
        const breathing = Math.sin(idleElapsed / 1500) * 0.025 + 1;
        const floatY = Math.sin(idleElapsed / 2000) * 1;
        
        ctx.save();
        ctx.translate(width / 2, height / 2 + floatY);
        ctx.scale(breathing, breathing);
        
        ctx.fillStyle = '#0F2747';
        ctx.beginPath();
        ctx.moveTo(-60, 15);
        ctx.lineTo(-45, -15);
        ctx.lineTo(-30, 15);
        ctx.lineTo(-35, 15);
        ctx.lineTo(-45, -5);
        ctx.lineTo(-55, 15);
        ctx.closePath();
        ctx.fill();
        
        const pGradient = ctx.createLinearGradient(-25, 0, 5, 0);
        pGradient.addColorStop(0, '#0F2747');
        pGradient.addColorStop(1, '#12C6B2');
        ctx.fillStyle = pGradient;
        ctx.beginPath();
        ctx.moveTo(-25, 15);
        ctx.lineTo(-25, -15);
        ctx.lineTo(-5, -15);
        ctx.quadraticCurveTo(5, -15, 5, -5);
        ctx.quadraticCurveTo(5, 2, -5, 2);
        ctx.lineTo(-5, 2);
        ctx.lineTo(-5, 15);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#12C6B2';
        ctx.shadowColor = '#12C6B2';
        ctx.shadowBlur = 8 * (breathing - 0.975) * 40;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-70, 5);
        ctx.bezierCurveTo(-30, 20, 0, 5, 20, -10);
        ctx.stroke();
        
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#12C6B2';
        ctx.beginPath();
        ctx.save();
        ctx.translate(15, -8);
        for (let i = 0; i < 5; i++) {
          const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
          const x = Math.cos(angle) * 4;
          const y = Math.sin(angle) * 4;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#0F2747';
        ctx.font = 'bold 18px Inter, system-ui, sans-serif';
        ctx.fillText('AstraPort', 30, 8);
        ctx.restore();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`block ${className}`}
      style={{ background: 'transparent' }}
    />
  );
};

export default AnimatedLogo;