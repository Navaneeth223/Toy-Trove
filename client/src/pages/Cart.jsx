import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { addToCart, removeFromCart } from '../store/cartSlice'

const Cart = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const cart = useSelector((state) => state.cart)
    const { cartItems } = cart

    const addToCartHandler = (product, qty) => {
        dispatch(addToCart({ ...product, qty }))
    }

    const removeFromCartHandler = (id) => {
        dispatch(removeFromCart(id))
    }

    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping')
    }

    return (
        <div className="pt-24 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <SectionTitle title="Your Treasure Chest" subtitle="Cart" />

                {cartItems.length === 0 ? (
                    <div className="text-center py-20">
                        <ShoppingBag size={64} className="mx-auto text-purple-200/20 mb-6" />
                        <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
                        <Link to="/shop" className="text-secondary hover:underline text-lg">
                            Go back and explore magic →
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Cart Items */}
                        <div className="flex-1 space-y-6">
                            {cartItems.map((item) => (
                                <motion.div
                                    key={item.product}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="glass p-4 rounded-2xl flex items-center gap-6"
                                >
                                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl bg-white/5" />

                                    <div className="flex-1">
                                        <Link to={`/product/${item.product}`} className="text-xl font-bold hover:text-secondary transition-colors">
                                            {item.name}
                                        </Link>
                                        <p className="text-purple-200/60 text-sm">{item.category}</p>
                                        <p className="text-accent font-bold mt-1 text-lg">${item.price}</p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <select
                                            value={item.qty}
                                            onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 focus:outline-none focus:border-secondary"
                                        >
                                            {[...Array(item.countInStock).keys()].map((x) => (
                                                <option key={x + 1} value={x + 1} className="bg-[#0f0c29]">
                                                    {x + 1}
                                                </option>
                                            ))}
                                        </select>

                                        <button
                                            onClick={() => removeFromCartHandler(item.product)}
                                            className="text-red-400 hover:text-red-300 transition-colors p-2 hover:bg-white/5 rounded-full"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:w-96 shrink-0">
                            <div className="glass p-8 rounded-3xl sticky top-24">
                                <h3 className="text-2xl font-bold mb-6">Order Summary</h3>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-purple-200/80">
                                        <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items</span>
                                        <span>${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-purple-200/80">
                                        <span>Shipping</span>
                                        <span>Calculated at checkout</span>
                                    </div>
                                    <div className="border-t border-white/10 pt-4 flex justify-between font-bold text-xl text-white">
                                        <span>Total</span>
                                        <span>${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={checkoutHandler}
                                    disabled={cartItems.length === 0}
                                    className="w-full bg-primary hover:bg-primary/80 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group"
                                >
                                    Proceed to Checkout
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Cart
