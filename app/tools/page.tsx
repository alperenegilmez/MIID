import Link from 'next/link'
import { Calculator, CheckSquare, Home, Car, DollarSign, TrendingUp } from 'lucide-react'

export default function ToolsPage() {
    const tools = [
        {
            title: 'Moving Checklist',
            description: 'Track your moving progress with an interactive checklist covering before moving, arrival, and settling in tasks.',
            icon: CheckSquare,
            href: '/tools/checklist',
            color: 'bg-blue-50 text-blue-600 border-blue-200'
        },
        {
            title: 'Loan Calculator',
            description: 'Calculate your monthly housing costs including mortgage, bank loans, taxes, and estimate long-term equity.',
            icon: Calculator,
            href: '/tools/loan-calculator',
            color: 'bg-purple-50 text-purple-600 border-purple-200'
        },
        {
            title: 'Car Cost Calculator',
            description: 'Compare buy vs lease options with a comprehensive Total Cost of Ownership (TCO) analysis. Multi-language support (EN/DA/TR/ES).',
            icon: Car,
            href: '/tools/car-cost-calculator',
            color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
        },
        {
            title: 'Cost of Living Calculator',
            description: 'Estimate your monthly expenses in Denmark including taxes, housing, food, transport, and more. Multi-language support (EN/DA/TR/ES).',
            icon: DollarSign,
            href: '/tools/cost-of-living-calculator',
            color: 'bg-amber-50 text-amber-600 border-amber-200'
        },
        {
            title: 'Danish Net Salary Calculator',
            description: 'Calculate your net salary in Denmark with accurate tax calculations including AM-bidrag, municipal tax, and top tax.',
            icon: TrendingUp,
            href: '/tools/danish-net-salary-calculator',
            color: 'bg-indigo-50 text-indigo-600 border-indigo-200'
        }
    ]

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <Link href="/" className="text-primary-600 hover:text-primary-800 mb-4 inline-block">&larr; Back to Home</Link>

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    <Home className="w-10 h-10 text-primary-600" />
                    Make It In Denmark Tools
                </h1>
                <p className="text-xl text-gray-600">Interactive resources to help you plan and manage your move to Denmark.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tools.map((tool) => {
                    const Icon = tool.icon
                    return (
                        <Link
                            key={tool.href}
                            href={tool.href}
                            className="group block bg-white rounded-xl shadow-sm border-2 border-gray-200 hover:border-primary-300 transition-all duration-200 overflow-hidden hover:shadow-md"
                        >
                            <div className="p-8">
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg ${tool.color} border-2 mb-4 transition-transform group-hover:scale-110`}>
                                    <Icon className="w-8 h-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                    {tool.title}
                                </h2>
                                <p className="text-gray-600 leading-relaxed">
                                    {tool.description}
                                </p>
                                <div className="mt-6 flex items-center text-primary-600 font-medium group-hover:gap-2 transition-all">
                                    Open Tool
                                    <span className="ml-2 group-hover:ml-0 transition-all">&rarr;</span>
                                </div>
                            </div>
                        </Link>
                    )
                })}
            </div>

            <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-2">💡 More Tools Coming Soon</h3>
                <p className="text-gray-700">
                    We&apos;re continuously adding new tools to help people moving to Denmark. Check back soon for additional calculators and resources!
                </p>
            </div>
        </div>
    )
}
