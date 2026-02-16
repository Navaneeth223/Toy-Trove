import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save, Upload } from 'lucide-react'
import axios from 'axios'
import SectionTitle from '../../components/SectionTitle'

const ProductEdit = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const isAddMode = !id

    const [name, setName] = useState('')
    const [price, setPrice] = useState(0)
    const [image, setImage] = useState('')
    const [brand, setBrand] = useState('')
    const [category, setCategory] = useState('')
    const [countInStock, setCountInStock] = useState(0)
    const [description, setDescription] = useState('')
    const [uploading, setUploading] = useState(false)

    useEffect(() => {
        if (!isAddMode) {
            const fetchProduct = async () => {
                try {
                    const { data } = await axios.get(`/api/products/${id}`)
                    setName(data.name)
                    setPrice(data.price)
                    setImage(data.image)
                    setBrand(data.brand)
                    setCategory(data.category)
                    setCountInStock(data.countInStock)
                    setDescription(data.description)
                } catch (error) {
                    console.error(error)
                }
            }
            fetchProduct()
        }
    }, [id, isAddMode])

    const uploadFileHandler = async (e) => {
        const file = e.target.files[0]
        const formData = new FormData()
        formData.append('image', file)
        setUploading(true)

        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }

            const { data } = await axios.post('/api/upload', formData, config)

            setImage(data.image)
            setUploading(false)
        } catch (error) {
            console.error(error)
            setUploading(false)
        }
    }

    const submitHandler = async (e) => {
        e.preventDefault()
        try {
            const productData = {
                name,
                price,
                image,
                brand,
                category,
                countInStock,
                description,
            }

            if (isAddMode) {
                await axios.post('/api/products', productData)
            } else {
                await axios.put(`/api/products/${id}`, productData)
            }
            navigate('/admin/productlist')
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div>
            <Link to="/admin/productlist" className="flex items-center gap-2 text-purple-200/60 hover:text-white mb-6 transition-colors">
                <ArrowLeft size={20} /> Back to Inventory
            </Link>

            <SectionTitle title={isAddMode ? 'Conjure Toy' : 'Modify Artifact'} subtitle={isAddMode ? 'Create' : 'Edit'} />

            <div className="max-w-3xl mx-auto glass p-8 rounded-3xl">
                <form onSubmit={submitHandler} className="space-y-6">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-bold mb-2 text-secondary">Name</label>
                        <input
                            type="text"
                            placeholder="Enter toy name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-white"
                        />
                    </div>

                    {/* Price & Stock */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold mb-2 text-secondary">Price</label>
                            <input
                                type="number"
                                placeholder="0.00"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 text-secondary">Stock Count</label>
                            <input
                                type="number"
                                placeholder="0"
                                value={countInStock}
                                onChange={(e) => setCountInStock(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-white"
                            />
                        </div>
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block text-sm font-bold mb-2 text-secondary">Magical Image</label>
                        <div className="flex items-center gap-4">
                            <input
                                type="text"
                                placeholder="Enter image URL"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-white"
                            />
                            <label className="cursor-pointer bg-white/10 hover:bg-white/20 p-3 rounded-xl transition-colors">
                                <Upload size={24} />
                                <input type="file" className="hidden" onChange={uploadFileHandler} />
                            </label>
                        </div>
                        {uploading && <p className="text-sm text-yellow-400 mt-2">Uploading magic...</p>}
                    </div>

                    {/* Brand & Category */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold mb-2 text-secondary">Brand</label>
                            <input
                                type="text"
                                placeholder="Enter brand"
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 text-secondary">Category</label>
                            <input
                                type="text"
                                placeholder="Enter category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-white"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-bold mb-2 text-secondary">Description</label>
                        <textarea
                            rows="4"
                            placeholder="Describe the magical properties..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-white"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/80 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                        <Save size={20} /> {isAddMode ? 'Create Artifact' : 'Update Artifact'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default ProductEdit
