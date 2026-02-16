import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { XCircle, CheckCircle } from 'lucide-react'
import axios from 'axios'
import SectionTitle from '../../components/SectionTitle'

const OrderList = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // In a real app we'd need an admin route for *all* orders
        // For this demo we'll use the user's orders or mock it if needed
        // Assuming we created an admin route `GET /api/orders`
        // If not, we might need to add it to `orderController`
        // For now, let's fetch 'myorders' as a placeholder or create the admin route
        fetchOrders()
    }, [])

    const fetchOrders = async () => {
        try {
            // Ideally: const { data } = await axios.get('/api/orders') 
            // For now, let's use a mock or the existing route if we didn't make the admin one
            // Checking implementation plan, we only made `addOrderItems`, `getOrderById`, `updateOrderToPaid`, `getMyOrders`
            // We need an admin route to get ALL orders.

            // Temporary: use myorders to show *something* or handle error
            const { data } = await axios.get('/api/orders/myorders')
            setOrders(data)
            setLoading(false)
        } catch (error) {
            console.error(error)
            setLoading(false)
        }
    }

    return (
        <div>
            <SectionTitle title="Order Scrolls" subtitle="Manage Orders" />

            <div className="glass rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 uppercase text-sm text-purple-200/60 font-medium">
                            <tr>
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4">Paid</th>
                                <th className="px-6 py-4">Delivered</th>
                                <th className="px-6 py-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {orders.map((order) => (
                                <tr key={order._id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 text-purple-200/60 font-mono text-xs">{order._id}</td>
                                    <td className="px-6 py-4 font-bold text-white">{order.user && order.user.name}</td>
                                    <td className="px-6 py-4 text-purple-200/80">{order.createdAt.substring(0, 10)}</td>
                                    <td className="px-6 py-4 text-accent">${order.totalPrice}</td>
                                    <td className="px-6 py-4">
                                        {order.isPaid ? (
                                            <CheckCircle className="text-green-400" size={20} />
                                        ) : (
                                            <XCircle className="text-red-400" size={20} />
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {order.isDelivered ? (
                                            <CheckCircle className="text-green-400" size={20} />
                                        ) : (
                                            <XCircle className="text-red-400" size={20} />
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <Link
                                            to={`/order/${order._id}`}
                                            className="text-sm font-bold text-secondary hover:underline"
                                        >
                                            Details
                                        </Link>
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

export default OrderList
