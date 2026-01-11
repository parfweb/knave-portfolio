'use client';

import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

export default function Overlay() {
    const { scrollYProgress } = useScroll();

    // Animations
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

    const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.75], [50, -50]);

    return (
        <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-center items-center text-white">
            {/* Section 1 */}
            <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute text-center drop-shadow-xl">
                <h1 className="text-8xl md:text-9xl font-bold tracking-tighter">KnavE</h1>
                <p className="text-xl md:text-2xl mt-4 font-light text-gray-100">Creative Developer.</p>
            </motion.div>

            {/* Section 2 */}
            <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute left-10 md:left-20 max-w-lg drop-shadow-xl">
                <h2 className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-white via-purple-200 to-pink-500 bg-clip-text text-transparent">I build digital experiences.</h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute right-10 md:right-20 max-w-lg text-right drop-shadow-xl">
                <h2 className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-cyan-300 via-blue-500 to-purple-600 bg-clip-text text-transparent">Bridging design & engineering.</h2>
            </motion.div>
        </div>
    );
}
