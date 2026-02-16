import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { clearCartItems } from '../store/cartSlice'

const PlaceOrder = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const cart = useSelector((state) => state.cart)

    useEffect(() => {
        if (cart.cartItems.length === 0) {
            navigate('/cart')
        }
    }, [cart.cartItems, navigate])

    const placeOrderHandler = () => {
        // Here we would dispatch createOrder action
        // For now, we simulate a successful order
        alert('Order Placed Successfully! (Simulation)')
        dispatch(clearCartItems())
        navigate('/')
    }

    return (
        <div className="pt-24 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <SectionTitle title="Confirm Your Bounty" subtitle="Checkout" />

                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="flex-1 space-y-8">
                        <div className="glass p-6 rounded-2xl">
                            <h3 className="text-xl font-bold mb-4 text-secondary">Shipping</h3>
                            <p className="text-purple-200/80">
                                <strong>Address:</strong> {cart.shippingAddress.address}, {cart.shippingAddress.city}, {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
                            </p>
                        </div>

                        <div className="glass p-6 rounded-2xl">
                            <h3 className="text-xl font-bold mb-4 text-secondary">Payment Method</h3>
                            <p className="text-purple-200/80">
                                <strong>Method:</strong> {cart.paymentMethod}
                            </p>
                        </div>

                        <div className="glass p-6 rounded-2xl">
                            <h3 className="text-xl font-bold mb-4 text-secondary">Order Items</h3>
                            {cart.cartItems.length === 0 ? (
                                <p>Your cart is empty</p>
                            ) : (
                                <div className="space-y-4">
                                    {cart.cartItems.map((item, index) => (
                                        <div key={index} className="flex items-center gap-4 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                                            <div className="flex-1">
                                                <Link to={`/product/${item.product}`} className="hover:text-secondary transition-colors">
                                                    {item.name}
                                                </Link>
                                            </div>
                                            <div className="text-purple-200/80">
                                                {item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="lg:w-96 shrink-0">
                        <div className="glass p-8 rounded-3xl sticky top-24">
                            <h3 className="text-2xl font-bold mb-6">Order Summary</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-purple-200/80">
                                    <span>Items</span>
                                    <span>${cart.itemsPrice}</span>
                                </div>
                                <div className="flex justify-between text-purple-200/80">
                                    <span>Shipping</span>
                                    <span>${cart.shippingPrice}</span>
                                </div>
                                <div className="flex justify-between text-purple-200/80">
                                    <span>Tax</span>
                                    <span>${cart.taxPrice}</span>
                                </div>
                                <div className="border-t border-white/10 pt-4 flex justify-between font-bold text-xl text-white">
                                    <span>Total</span>
                                    <span>${cart.totalPrice}</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="w-full bg-primary hover:bg-primary/80 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20"
                                disabled={cart.cartItems.length === 0}
                                onClick={placeOrderHandler}
                            >
                                Place Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PlaceOrder
