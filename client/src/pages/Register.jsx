import React from 'react'
import SectionTitle from '../components/SectionTitle'

const Register = () => {
    return (
        <div className="pt-32 min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md glass p-8 rounded-3xl">
                <SectionTitle title="Manifest Existence" subtitle="Register" />
                <form className="space-y-6">
                    <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors" />
                    <input type="email" placeholder="Email Scroll" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors" />
                    <input type="password" placeholder="Pass-spell" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors" />
                    <button className="w-full magical-gradient py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">Manifest</button>
                </form>
            </div>
        </div>
    )
}

export default Register
