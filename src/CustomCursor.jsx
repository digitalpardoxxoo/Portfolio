import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const dotRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const onMouseMove = (e) => {
            if (!isVisible) setIsVisible(true);

            const { clientX, clientY } = e;
            if (cursorRef.current && dotRef.current) {
                // Moving with transform for smoother performance
                cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
                dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
            }

            // Detect clickable elements for 'hover' effect
            const target = e.target;
            const isClickable = target.closest('a, button, .skill-pill, .project-card, .info-card, .logo, .nav-link');
            setIsHovering(!!isClickable);
        };

        const onMouseDown = () => {
            if (cursorRef.current) cursorRef.current.style.transform += ' scale(0.8)';
        };

        const onMouseUp = () => {
            // Transform gets updated on next mousemove anyway, but we can reset scale here
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        // Initial check for visibility
        setIsVisible(true);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, [isVisible]);

    return (
        <>
            <style>{`
                .radium-cursor {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: ${isHovering ? '60px' : '26px'};
                    height: ${isHovering ? '60px' : '26px'};
                    background-color: ${isHovering ? 'rgba(255, 0, 60, 0.1)' : 'transparent'};
                    border: 2px solid var(--accent);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 999999;
                    box-shadow: 0 0 ${isHovering ? '30px' : '15px'} var(--accent), 
                                inset 0 0 ${isHovering ? '15px' : '5px'} var(--accent);
                    transition: width 0.3s cubic-bezier(0.19, 1, 0.22, 1), 
                                height 0.3s cubic-bezier(0.19, 1, 0.22, 1), 
                                background-color 0.3s ease, 
                                box-shadow 0.3s ease;
                    display: ${isVisible ? 'block' : 'none'};
                    will-change: transform, width, height;
                }
                .radium-cursor-dot {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 6px;
                    height: 6px;
                    background-color: var(--accent);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1000000;
                    box-shadow: 0 0 10px var(--accent);
                    display: ${isVisible ? 'block' : 'none'};
                    will-change: transform;
                }
            `}</style>
            <div ref={cursorRef} className="radium-cursor" />
            <div ref={dotRef} className="radium-cursor-dot" />
        </>
    );
};

export default CustomCursor;
