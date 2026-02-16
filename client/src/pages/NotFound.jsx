import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Ghost } from 'lucide-react'

const NotFound = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
            {/* Background Magic */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-700" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
            >
                <Ghost size={120} className="text-purple-200/20 mx-auto mb-8 animate-bounce" />
                <h1 className="text-9xl font-black text-glow mb-4">404</h1>
                <h2 className="text-3xl font-bold mb-6 text-white">Lost in the Void?</h2>
                <p className="text-xl text-purple-200/80 mb-8 max-w-lg mx-auto">
                    The toy you are looking for has floated away into another dimension.
                </p>

                <Link
                    to="/"
                    className="inline-block px-8 py-4 magical-gradient rounded-full font-bold text-lg shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105"
                >
                    Return to Safety
                </Link>
            </motion.div>
        </div>
    )
}

export default NotFound
