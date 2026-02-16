import React from 'react'
import { motion } from 'framer-motion'

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-toy-bg">
            <div className="relative">
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="w-24 h-24 border-4 border-purple-500/20 border-t-secondary rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-primary/20 rounded-full blur-xl animate-pulse" />
                </div>
            </div>
        </div>
    )
}

export default LoadingScreen
