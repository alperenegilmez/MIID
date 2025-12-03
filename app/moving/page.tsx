import { notFound } from 'next/navigation'
import Link from 'next/link'

const topic = {
    title: "Moving to Denmark",
    description: "Everything you need to know about the logistics of moving.",
    subtopics: ["Visas & Permits", "Customs", "Moving Companies", "Checklist"]
}

export default function MovingPage() {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
                <Link href="/" className="text-primary-600 hover:text-primary-800 mb-4 inline-block">&larr; Back to Home</Link>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{topic.title}</h1>
                <p className="text-xl text-gray-600">{topic.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {topic.subtopics.map((subtopic) => (
                    <Link
                        key={subtopic}
                        href={`/moving/${subtopic.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')}`}
                        className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                    >
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{subtopic}</h3>
                        <p className="text-gray-600 mb-4">Detailed guide about {subtopic.toLowerCase()}.</p>
                        <span className="text-primary-600 font-medium hover:text-primary-800">
                            Read more &rarr;
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    )
}
