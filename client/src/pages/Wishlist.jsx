import React from 'react'
import SectionTitle from '../components/SectionTitle'
import { Heart } from 'lucide-react'

const Wishlist = () => {
    return (
        <div className="pt-24 min-h-screen max-w-7xl mx-auto px-4">
            <SectionTitle title="Desires & Dreams" subtitle="Wishlist" />
            <div className="glass p-20 rounded-3xl text-center">
                <Heart size={64} className="text-secondary mx-auto mb-6 opacity-20" />
                <h2 className="text-2xl font-bold mb-2">No wishes made yet</h2>
                <p className="text-purple-200/60 transition-colors hover:text-white cursor-pointer">Start your collection by hearting some magic!</p>
            </div>
        </div>
    )
}

export default Wishlist
