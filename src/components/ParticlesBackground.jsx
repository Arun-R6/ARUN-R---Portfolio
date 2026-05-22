import { useEffect, useRef } from 'react';

export default function ParticlesBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null, radius: 150 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particlesArray = [];

    // Track mouse
    const handleMouseMove = (event) => {
      mouseRef.current.x = event.clientX;
      mouseRef.current.y = event.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    class Particle {
      constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        // Keep particles in bounds
        if (this.x > canvas.width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.directionY = -this.directionY;
        }

        // Mouse collision interaction (gently push away from mouse)
        const dx = mouseRef.current.x - this.x;
        const dy = mouseRef.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseRef.current.radius && mouseRef.current.x !== null) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          // Force decreases as distance increases
          const force = (mouseRef.current.radius - distance) / mouseRef.current.radius;
          
          this.x -= forceDirectionX * force * 3;
          this.y -= forceDirectionY * force * 3;
        }

        // Constant speed
        this.x += this.directionX;
        this.y += this.directionY;

        this.draw();
      }
    }

    function initParticles() {
      particlesArray = [];
      // Dynamic density based on canvas area
      const numberOfParticles = Math.min(120, Math.floor((canvas.width * canvas.height) / 13000));
      
      const colors = [
        'rgba(168, 85, 247, 0.45)', // Neon Purple
        'rgba(6, 182, 212, 0.45)',  // Neon Cyan
        'rgba(124, 58, 237, 0.3)',  // Solid Purple
      ];

      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 2 + 1; // 1px to 3px
        const x = Math.random() * (canvas.width - size * 2) + size;
        const y = Math.random() * (canvas.height - size * 2) + size;
        const directionX = (Math.random() * 0.6) - 0.3; // Very slow speed
        const directionY = (Math.random() * 0.6) - 0.3;
        const color = colors[Math.floor(Math.random() * colors.length)];

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
      }
    }

    // Connect particles with glowing lines
    function connect() {
      const maxDistance = 110;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a + 1; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            // Opacity scales with proximity
            const opacity = 1 - (distance / maxDistance);
            ctx.strokeStyle = `rgba(168, 85, 247, ${opacity * 0.12})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }

        // Draw line from mouse to nearest particles
        if (mouseRef.current.x !== null) {
          const dx = particlesArray[a].x - mouseRef.current.x;
          const dy = particlesArray[a].y - mouseRef.current.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouseRef.current.radius) {
            const opacity = 1 - (distance / mouseRef.current.radius);
            ctx.strokeStyle = `rgba(6, 182, 212, ${opacity * 0.18})`; // Cyan links for mouse
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
            ctx.stroke();
          }
        }
      }
    }

    // Set dimensions & resize handler
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    // Bind event listeners
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Initial size and particle load
    handleResize();

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Render subtle background grid glow or grid overlay in Canvas (optional, we do it in CSS)
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connect();
      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-20 w-full h-full bg-[#030014] pointer-events-none"
    />
  );
}
