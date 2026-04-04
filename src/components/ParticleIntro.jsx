// src/components/ParticleIntro.jsx
import React, { useEffect, useRef } from 'react';

const ParticleIntro = ({ onComplete, speed = 0.05, duration = 2000 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let particlesArray = [];
    let animationFrameId;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // --- TEXT RENDERING ---
    ctx.fillStyle = 'white';
    const fontSize = Math.min(canvas.width / 8, 150);
    ctx.font = `900 ${fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FINANCE UI', canvas.width / 2, canvas.height / 2);

    const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    class Particle {
      constructor(x, y) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 2 + 1;
      }
      
      update() {
        // --- CONTROL SPEED HERE ---
        // 'speed' prop decide karega ki kitni jaldi assemble hona hai
        let dx = this.baseX - this.x;
        let dy = this.baseY - this.y;
        this.x += dx * speed; 
        this.y += dy * speed;
      }

      draw() {
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const scanGap = 6;
    for (let y = 0; y < textCoordinates.height; y += scanGap) {
      for (let x = 0; x < textCoordinates.width; x += scanGap) {
        if (textCoordinates.data[(y * 4 * textCoordinates.width) + (x * 4) + 3] > 128) {
          particlesArray.push(new Particle(x, y));
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // --- CONTROL STABLE TIME HERE ---
    // 'duration' prop decide karega dashboard kab load hoga
    const timer = setTimeout(() => {
      onComplete();
    }, duration);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timer);
    };
  }, [onComplete, speed, duration]);

  return (
    <div className="fixed inset-0 bg-slate-950 z-50">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default ParticleIntro;