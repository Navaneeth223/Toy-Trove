import React, { useState } from 'react'
import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import ProductCard from '../components/ProductCard'
import { Filter, SlidersHorizontal, ChevronDown } from 'lucide-react'

// Mock Data
const products = [
    { id: 1, name: 'Galactic Explorer', price: 49.99, category: 'Space', image: 'https://images.unsplash.com/photo-1534067783741-514d4dddb79e?auto=format&fit=crop&q=80&w=500' },
    { id: 2, name: 'Magical Unicorn', price: 29.99, category: 'Plush', image: 'https://images.unsplash.com/photo-1558281146-5604dc909199?auto=format&fit=crop&q=80&w=500' },
    { id: 3, name: 'Robo Builder', price: 89.99, category: 'Robotics', image: 'https://images.unsplash.com/photo-1560167016-022b78a0258e?auto=format&fit=crop&q=80&w=500' },
    { id: 4, name: 'Ancient Dragon', price: 59.99, category: 'Fantasy', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&q=80&w=500' },
    { id: 5, name: 'Speed Racer', price: 34.99, category: 'Vehicles', image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&q=80&w=500' },
    { id: 6, name: 'Mind Puzzle', price: 19.99, category: 'Educational', image: 'https://images.unsplash.com/photo-1587654780291-39c940483731?auto=format&fit=crop&q=80&w=500' },
]

const FilterSection = ({ title, options }) => (
    <div className="mb-8">
        <h4 className="font-bold mb-4 flex items-center justify-between cursor-pointer group">
            {title} <ChevronDown size={16} className="text-purple-400 group-hover:text-white transition-colors" />
        </h4>
        <div className="space-y-2">
            {options.map((opt) => (
                <label key={opt} className="flex items-center space-x-3 cursor-pointer group">
                    <div className="w-5 h-5 rounded border border-white/20 flex items-center justify-center group-hover:border-secondary transition-colors">
                        {/* Checkbox state logic would go here */}
                    </div>
                    <span className="text-purple-200/60 group-hover:text-white transition-colors text-sm">{opt}</span>
                </label>
            ))}
        </div>
    </div>
)

const Shop = () => {
    const [showFilters, setShowFilters] = useState(false)

    return (
        <div className="pt-24 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <SectionTitle title="The Collection" subtitle="Explore Wonders" />

                {/* Controls */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
                    >
                        <Filter size={18} /> Filters
                    </button>

                    <div className="flex items-center gap-4">
                        <span className="text-purple-200/60">Sort by:</span>
                        <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-secondary">
                            <option className="bg-[#0f0c29]">Featured</option>
                            <option className="bg-[#0f0c29]">Price: Low to High</option>
                            <option className="bg-[#0f0c29]">Price: High to Low</option>
                            <option className="bg-[#0f0c29]">Newest</option>
                        </select>
                    </div>
                </div>

                <div className="flex gap-12 items-start">
                    {/* Sidebar */}
                    <motion.aside
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0, width: showFilters ? 'auto' : 0, overflow: 'hidden' }}
                        className={`hidden md:block w-64 shrink-0 transition-all duration-300 ${!showFilters && 'hidden'}`}
                    >
                        <div className="glass p-6 rounded-2xl sticky top-24">
                            <div className="flex items-center gap-2 text-xl font-bold mb-6 text-secondary">
                                <SlidersHorizontal size={20} /> Refine
                            </div>
                            <FilterSection title="Categories" options={['Action Figures', 'Dolls', 'Educational', 'Vehicles', 'Plush']} />
                            <FilterSection title="Price Range" options={['Under $25', '$25 - $50', '$50 - $100', 'Over $100']} />
                            <FilterSection title="Age Group" options={['0-2 Years', '3-5 Years', '6-8 Years', '9+ Years']} />
                        </div>
                    </motion.aside>

                    {/* Grid */}
                    <div className="flex-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Shop
