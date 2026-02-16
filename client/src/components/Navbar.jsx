import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Heart, User, Search } from 'lucide-react'

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
                <Link to="/" className="text-2xl font-black text-glow">
                    Toy<span className="text-secondary">Trove</span>
                </Link>

                <div className="hidden md:flex items-center space-x-8 font-medium">
                    <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
                    <Link to="/shop" className="hover:text-secondary transition-colors">Shop</Link>
                    <Link to="/about" className="hover:text-secondary transition-colors">Story</Link>
                </div>

                <div className="flex items-center space-x-6">
                    <button className="hover:text-secondary transition-colors">
                        <Search size={22} />
                    </button>
                    <Link to="/wishlist" className="hover:text-secondary transition-colors relative">
                        <Heart size={22} />
                    </Link>
                    <Link to="/cart" className="hover:text-secondary transition-colors relative">
                        <ShoppingCart size={22} />
                        <span className="absolute -top-2 -right-2 bg-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
                    </Link>
                    <Link to="/login" className="hover:text-secondary transition-colors">
                        <User size={22} />
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
