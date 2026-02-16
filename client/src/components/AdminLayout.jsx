import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, LogOut } from 'lucide-react'

const AdminLayout = () => {
    const location = useLocation()

    const isActive = (path) => location.pathname === path

    const navItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Products', path: '/admin/productlist', icon: Package },
        { name: 'Orders', path: '/admin/orderlist', icon: ShoppingBag },
        { name: 'Users', path: '/admin/userlist', icon: Users },
        // { name: 'Settings', path: '/admin/settings', icon: Settings },
    ]

    return (
        <div className="pt-20 min-h-screen flex">
            {/* Sidebar */}
            <aside className="w-64 glass border-r border-white/10 hidden md:flex flex-col fixed h-full z-10 transition-all duration-300">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-glow">Admin Panel</h2>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive(item.path)
                                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                    : 'text-purple-200/60 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4">
                    <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-8">
                <Outlet />
            </main>
        </div>
    )
}

export default AdminLayout
