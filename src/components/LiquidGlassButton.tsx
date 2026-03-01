'use client';

import { useEffect, useRef, useCallback } from 'react';

// html2canvas must be loaded before the liquid glass classes
declare global {
    interface Window {
        html2canvas: (element: HTMLElement, options?: Record<string, unknown>) => Promise<HTMLCanvasElement>;
        glassControls?: {
            blurRadius?: number;
            edgeIntensity?: number;
            rimIntensity?: number;
            baseIntensity?: number;
            edgeDistance?: number;
            rimDistance?: number;
            baseDistance?: number;
            cornerBoost?: number;
            rippleEffect?: number;
        };
        Container: any;
        Button: any;
    }
}

interface LiquidGlassButtonProps {
    text: string;
    size?: number;
    type?: 'rounded' | 'circle' | 'pill';
    tintOpacity?: number;
    warp?: boolean;
    onClick?: () => void;
    className?: string;
    style?: React.CSSProperties;
}

/**
 * React wrapper for the liquid-glass-js WebGL Button.
 * Loads html2canvas + container.js + button.js dynamically and renders a real
 * WebGL-powered liquid glass button from dashersw/liquid-glass-js.
 */
export default function LiquidGlassButton({
    text,
    size = 18,
    type = 'pill',
    tintOpacity = 0.2,
    warp = false,
    onClick,
    className = '',
    style = {},
}: LiquidGlassButtonProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonInstanceRef = useRef<any>(null);
    const loadedRef = useRef(false);

    const initButton = useCallback(() => {
        if (!containerRef.current || !window.Button || buttonInstanceRef.current) return;

        try {
            const btn = new window.Button({
                text,
                size,
                type,
                tintOpacity,
                warp,
                onClick: onClick ? () => onClick() : null,
            });

            // Mount the glass button element into our React container
            if (containerRef.current && btn.element) {
                containerRef.current.innerHTML = '';
                containerRef.current.appendChild(btn.element);
                buttonInstanceRef.current = btn;
            }
        } catch (err) {
            console.warn('LiquidGlassButton init error:', err);
        }
    }, [text, size, type, tintOpacity, warp, onClick]);

    useEffect(() => {
        if (loadedRef.current) {
            initButton();
            return;
        }

        // Load scripts in sequence: html2canvas → container.js → button.js
        const loadScript = (src: string): Promise<void> =>
            new Promise((resolve, reject) => {
                // Check if already loaded
                const existing = document.querySelector(`script[src="${src}"]`);
                if (existing) { resolve(); return; }

                const script = document.createElement('script');
                script.src = src;
                script.async = true;
                script.onload = () => resolve();
                script.onerror = () => reject(new Error(`Failed to load ${src}`));
                document.head.appendChild(script);
            });

        // Load glass.css
        const loadCSS = (href: string) => {
            if (document.querySelector(`link[href="${href}"]`)) return;
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            document.head.appendChild(link);
        };

        const load = async () => {
            try {
                loadCSS('/liquid-glass/glass.css');
                await loadScript('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js');
                await loadScript('/liquid-glass/container.js');
                await loadScript('/liquid-glass/button.js');
                loadedRef.current = true;
                initButton();
            } catch (err) {
                console.warn('Failed to load liquid-glass-js:', err);
            }
        };

        load();

        return () => {
            // Cleanup
            if (buttonInstanceRef.current) {
                buttonInstanceRef.current = null;
            }
        };
    }, [initButton]);

    return (
        <div
            ref={containerRef}
            className={`liquid-glass-wrapper ${className}`}
            style={{
                display: 'inline-flex',
                ...style,
            }}
        />
    );
}
