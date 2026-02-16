import React from 'react'
import SectionTitle from '../components/SectionTitle'
import { User } from 'lucide-react'

const Profile = () => {
    return (
        <div className="pt-24 min-h-screen max-w-7xl mx-auto px-4">
            <SectionTitle title="Adventurer's Log" subtitle="Profile" />
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-80 glass p-8 rounded-3xl space-y-6">
                    <div className="w-24 h-24 bg-primary/20 rounded-full mx-auto flex items-center justify-center">
                        <User size={48} className="text-secondary" />
                    </div>
                    <div className="text-center">
                        <h3 className="text-xl font-bold">Adventurer Name</h3>
                        <p className="text-purple-200/60">Novice Collector</p>
                    </div>
                </div>
                <div className="flex-1 glass p-8 rounded-3xl">
                    <h3 className="text-xl font-bold mb-6">Recent Spells (Orders)</h3>
                    <p className="text-purple-200/60">You haven't made any transactions in this realm yet.</p>
                </div>
            </div>
        </div>
    )
}

export default Profile
