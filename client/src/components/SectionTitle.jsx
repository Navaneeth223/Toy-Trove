import React from 'react'
import { motion } from 'framer-motion'

const SectionTitle = ({ title, subtitle }) => {
    return (
        <div className="text-center mb-16">
            <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-secondary font-bold uppercase tracking-widest text-sm"
            >
                {subtitle}
            </motion.span>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-black mt-2 text-glow"
            >
                {title}
            </motion.h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-6 rounded-full" />
        </div>
    )
}

export default SectionTitle
