import React, { useEffect, useRef } from 'react';

const LightningCursor = () => {
    const canvasRef = useRef(null);
    const pointsRef = useRef([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        handleResize();
        window.addEventListener('resize', handleResize);

        const handleMouseMove = (e) => {
            // Intense red sparks
            for (let i = 0; i < 3; i++) {
                pointsRef.current.push({
                    x: e.clientX,
                    y: e.clientY,
                    age: 0,
                    opacity: 1,
                    vx: (Math.random() - 0.5) * 10,
                    vy: (Math.random() - 0.5) * 10,
                    size: Math.random() * 2 + 1
                });
            }
        };
        window.addEventListener('mousemove', handleMouseMove);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            pointsRef.current = pointsRef.current.filter(p => {
                p.age++;
                p.x += p.vx;
                p.y += p.vy;
                p.vx *= 0.95; // some friction
                p.vy *= 0.95;
                p.opacity = 1 - p.age / 12; // lifespan

                // Core lightning line
                ctx.beginPath();
                ctx.strokeStyle = `hsla(345, 100%, 75%, ${p.opacity})`;
                ctx.lineWidth = p.size;

                const jitterX = (Math.random() - 0.5) * 20;
                const jitterY = (Math.random() - 0.5) * 20;

                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x + jitterX, p.y + jitterY);
                ctx.stroke();

                // Glow trail
                ctx.beginPath();
                ctx.strokeStyle = `rgba(255, 0, 60, ${p.opacity * 0.4})`;
                ctx.lineWidth = p.size * 4;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x + jitterX, p.y + jitterY);
                ctx.stroke();

                return p.age < 12;
            });

            requestAnimationFrame(animate);
        };

        const animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                zIndex: 99999,
                width: '100%',
                height: '100%'
            }}
        />
    );
};

export default LightningCursor;
