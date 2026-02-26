import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface CareerChatbotProps {
    isLoading?: boolean;
}

export const SiriAura = () => {
    return (
        <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none overflow-hidden rounded-b-xl">
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                    rotate: [0, 90, 180, 270, 360],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[150%] h-32 bg-gradient-to-t from-purple-500/40 via-blue-500/20 to-transparent blur-3xl"
            />
            <motion.div
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[120%] h-24 bg-gradient-to-t from-cyan-400/30 via-transparent to-transparent blur-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
    );
};

export const CareerChatbotContent = () => {
    // Replace with actual Space URL if known, or fallback to placeholder pattern
    // The user specified: https://[YOUR-HF-USERNAME]-[YOUR-SPACE-NAME].hf.space
    // For now I'll use a placeholder URL and the user can easily swap it
    const hfUrl = "https://maanteckwani-career-chatbot.hf.space";

    return (
        <div className="relative w-full h-full bg-white/10 flex flex-col">
            <iframe
                src="https://maan-teckwani-career-alter-ego.hf.space"
                className="w-full h-full border-none"
                allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-downloads"
            />
            <SiriAura />
        </div>
    );
};
