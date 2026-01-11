'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

export default function ScrollyCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Track current frame index to avoid unnecessary redraws
    const currentFrameRef = useRef(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Load manifest and images
    useEffect(() => {
        async function loadResources() {
            try {
                const res = await fetch('/manifest.json');
                const filenames: string[] = await res.json();

                // Sort filenames just in case, though they seemed sorted
                filenames.sort();

                const loadedImages: HTMLImageElement[] = [];
                let loadedCount = 0;

                filenames.forEach((filename) => {
                    const img = new Image();
                    img.src = `/sequence/${filename}`;
                    img.onload = () => {
                        loadedCount++;
                        if (loadedCount === filenames.length) {
                            setImages(loadedImages);
                            setIsLoaded(true);
                        }
                    };
                    loadedImages.push(img);
                });
            } catch (error) {
                console.error('Failed to load manifest or images:', error);
            }
        }

        loadResources();
    }, []);

    // Render logic
    useEffect(() => {
        if (!canvasRef.current || images.length === 0 || !isLoaded) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const render = (index: number) => {
            const img = images[index];
            if (!img) return;

            // Object-fit: cover logic
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const imgWidth = img.width;
            const imgHeight = img.height;

            const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
            const x = (canvasWidth - imgWidth * scale) / 2;
            const y = (canvasHeight - imgHeight * scale) / 2;

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
        };

        // Initial render
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            render(currentFrameRef.current);
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        return () => window.removeEventListener('resize', resizeCanvas);
    }, [images, isLoaded]);

    // Update frame on scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!images.length || !canvasRef.current) return;

        // Calculate frame index
        const totalFrames = images.length;
        const frameIndex = Math.min(
            Math.max(Math.floor(latest * (totalFrames - 1)), 0),
            totalFrames - 1
        );

        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;

            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const img = images[frameIndex];

            // We assume canvas dimensions are valid from resize listener/initial setup
            // Re-running the draw logic here
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const imgWidth = img.width;
            const imgHeight = img.height;

            const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
            const x = (canvasWidth - imgWidth * scale) / 2;
            const y = (canvasHeight - imgHeight * scale) / 2;

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
        }
    });

    return (
        <div ref={containerRef} className="h-[500vh] relative bg-[#121212]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="w-full h-full block" />
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/50">
                        Loading sequence...
                    </div>
                )}
            </div>
        </div>
    );
}
