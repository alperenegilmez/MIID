import Link from 'next/link'
import { ArrowRight, Home, Briefcase, Users, ShoppingCart, GraduationCap } from 'lucide-react'

export default function HomePage() {
    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full bg-primary-50 py-20 px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
                    Welcome to Denmark
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                    Your comprehensive guide to settling in, finding work, and building a life in the happiest country on Earth.
                </p>
                <div className="flex justify-center gap-4">
                    <Link href="/moving" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                        Start Your Journey
                    </Link>
                    <Link href="/tools" className="bg-white text-primary-600 border border-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-primary-50 transition-colors">
                        Use Tools
                    </Link>
                </div>
            </section>

            {/* Topics Grid */}
            <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Everything You Need to Know</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <TopicCard
                        title="Moving"
                        description="Visas, customs, and the logistics of getting here."
                        icon={<ArrowRight className="w-8 h-8 text-primary-600" />}
                        href="/moving"
                    />
                    <TopicCard
                        title="Housing"
                        description="Renting, buying, and understanding the Danish housing market."
                        icon={<Home className="w-8 h-8 text-primary-600" />}
                        href="/housing"
                    />
                    <TopicCard
                        title="Work"
                        description="Job search, work culture, and taxes."
                        icon={<Briefcase className="w-8 h-8 text-primary-600" />}
                        href="/work"
                    />
                    <TopicCard
                        title="Family & Children"
                        description="Schools, daycare, and activities for kids."
                        icon={<Users className="w-8 h-8 text-primary-600" />}
                        href="/family"
                    />
                    <TopicCard
                        title="Daily Life"
                        description="Groceries, transport, and social norms."
                        icon={<ShoppingCart className="w-8 h-8 text-primary-600" />}
                        href="/daily-life"
                    />
                    <TopicCard
                        title="Education"
                        description="Public and private schools, universities."
                        icon={<GraduationCap className="w-8 h-8 text-primary-600" />}
                        href="/education"
                    />
                </div>
            </section>
        </div>
    )
}

function TopicCard({ title, description, icon, href }: { title: string, description: string, icon: React.ReactNode, href: string }) {
    return (
        <Link href={href} className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="bg-primary-50 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </Link>
    )
}
