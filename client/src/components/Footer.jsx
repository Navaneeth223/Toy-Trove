import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-[#0a081d] border-t border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-6">
                    <Link to="/" className="text-3xl font-black text-glow">
                        Toy<span className="text-secondary">Trove</span>
                    </Link>
                    <p className="text-purple-200/60 leading-relaxed">
                        Crafting magical moments and legendary adventures through curated toys from across the multiverse.
                    </p>
                    <div className="flex items-center space-x-4">
                        <a href="#" className="hover:text-secondary transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="hover:text-secondary transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="hover:text-secondary transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="hover:text-secondary transition-colors"><Youtube size={20} /></a>
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-6">Explore</h4>
                    <ul className="space-y-4 text-purple-200/60">
                        <li><Link to="/shop" className="hover:text-secondary transition-colors">Action Figures</Link></li>
                        <li><Link to="/shop" className="hover:text-secondary transition-colors">Educational</Link></li>
                        <li><Link to="/shop" className="hover:text-secondary transition-colors">Board Games</Link></li>
                        <li><Link to="/shop" className="hover:text-secondary transition-colors">Plushies</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-6">Support</h4>
                    <ul className="space-y-4 text-purple-200/60">
                        <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact Us</Link></li>
                        <li><Link to="/shipping" className="hover:text-secondary transition-colors">Shipping Info</Link></li>
                        <li><Link to="/returns" className="hover:text-secondary transition-colors">Returns</Link></li>
                        <li><Link to="/faq" className="hover:text-secondary transition-colors">FAQ</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-6">Magical Updates</h4>
                    <p className="text-purple-200/60 mb-4">Join our newsletter for exclusive releases.</p>
                    <div className="relative">
                        <input
                            type="email"
                            placeholder="Magic email..."
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-secondary"
                        />
                        <button className="absolute right-2 top-2 bottom-2 px-4 bg-primary rounded-md text-sm font-bold">
                            Join
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/5 text-center text-purple-200/40 text-sm">
                &copy; 2026 ToyTrove. Handcrafted with magic by Senior Devs.
            </div>
        </footer>
    )
}

export default Footer
