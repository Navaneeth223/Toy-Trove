import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Eye } from 'lucide-react'

const ProductCard = ({ product }) => {
    return (
        <motion.div
            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="glass rounded-2xl overflow-hidden relative group"
        >
            {/* Image Container */}
            <div className="h-64 overflow-hidden relative bg-black/20 flex items-center justify-center p-4">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors" title="Quick View">
                        <Eye size={20} />
                    </button>
                    <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-secondary transition-colors" title="Add to Wishlist">
                        <Heart size={20} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="text-xs font-bold text-secondary mb-2 uppercase tracking-wider">{product.category}</div>
                <h3 className="text-xl font-bold mb-2 text-white truncate">{product.name}</h3>

                <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-black text-accent">${product.price}</span>
                    <button className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg font-bold transition-all text-sm">
                        <ShoppingCart size={16} /> Add
                    </button>
                </div>
            </div>
        </motion.div>
    )
}

export default ProductCard
