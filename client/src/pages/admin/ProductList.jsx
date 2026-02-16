import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Edit, Trash2, Plus, MoreHorizontal } from 'lucide-react'
import axios from 'axios'
import SectionTitle from '../../components/SectionTitle'

const ProductList = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('/api/products')
            setProducts(data.products)
            setLoading(false)
        } catch (error) {
            console.error(error)
            setLoading(false)
        }
    }

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure?')) {
            // DELETE request would go here
            // For now, optimistic update
            setProducts(products.filter(p => p._id !== id))
        }
    }

    const createProductHandler = () => {
        // Navigate to create page or api call
        navigate('/admin/product/new/edit')
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <SectionTitle title="Inventory" subtitle="Product Management" />
                <button
                    onClick={createProductHandler}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg"
                >
                    <Plus size={20} /> Create Product
                </button>
            </div>

            <div className="glass rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 uppercase text-sm text-purple-200/60 font-medium">
                            <tr>
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Brand</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {products.map((product) => (
                                <tr key={product._id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 text-purple-200/60 font-mono text-xs">{product._id}</td>
                                    <td className="px-6 py-4 font-bold text-white">{product.name}</td>
                                    <td className="px-6 py-4 text-accent">${product.price}</td>
                                    <td className="px-6 py-4 text-purple-200/80">{product.category}</td>
                                    <td className="px-6 py-4 text-purple-200/80">{product.brand}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <Link
                                                to={`/admin/product/${product._id}/edit`}
                                                className="p-2 bg-white/5 rounded-lg hover:bg-white/20 text-white transition-colors"
                                            >
                                                <Edit size={16} />
                                            </Link>
                                            <button
                                                onClick={() => deleteHandler(product._id)}
                                                className="p-2 bg-red-500/10 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default ProductList
