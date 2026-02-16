import React from 'react'
import { motion } from 'framer-motion'
import Hero3D from '../components/Hero3D'

const Home = () => {
    return (
        <div className="pt-20">
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="z-10 text-center px-4 pointer-events-none">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-6xl md:text-9xl font-black mb-6 text-glow tracking-tighter"
                    >
                        Toy<span className="text-secondary">Trove</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-xl md:text-2xl text-purple-200/80 mb-8 max-w-2xl mx-auto font-light"
                    >
                        Enter a magical universe where imagination takes flight in 3D.
                    </motion.p>
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="px-10 py-5 magical-gradient rounded-full font-bold text-xl shadow-2xl hover:shadow-purple-500/50 transition-all pointer-events-auto"
                    >
                        Enter the Trove
                    </motion.button>
                </div>

                {/* 3D Scene Background */}
                <div className="absolute inset-0 z-0">
                    <Hero3D />
                </div>
            </section>
        </div>
    )
}

export default Home
