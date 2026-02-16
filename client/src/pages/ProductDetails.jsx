import React from 'react'
import { useParams } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'

const ProductDetails = () => {
    const { id } = useParams()
    return (
        <div className="pt-24 min-h-screen max-w-7xl mx-auto px-4">
            <SectionTitle title="Toy Specifications" subtitle="Artifact Details" />
            <div className="glass p-12 rounded-3xl text-center">
                <h2 className="text-3xl font-bold mb-4">Product ID: {id}</h2>
                <p className="text-purple-200/60 mb-8">Detailed 3D analysis and magical attributes coming soon...</p>
            </div>
        </div>
    )
}

export default ProductDetails
