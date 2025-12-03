import Link from 'next/link'

export default function LoanCalculatorPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <div className="bg-white border-b border-gray-200 px-4 py-3">
                <div className="max-w-7xl mx-auto">
                    <Link href="/tools" className="text-primary-600 hover:text-primary-800 inline-flex items-center font-medium">
                        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Tools
                    </Link>
                </div>
            </div>

            <div className="flex-1">
                <iframe
                    src="/loan-calculator.html"
                    className="w-full h-full min-h-screen border-0"
                    title="Housing Loan Calculator"
                />
            </div>
        </div>
    )
}
