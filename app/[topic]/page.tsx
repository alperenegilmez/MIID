import { notFound } from 'next/navigation'
import Link from 'next/link'

// This would typically come from a CMS or database
const topicsData: Record<string, { title: string; description: string; subtopics: string[] }> = {
    moving: {
        title: "Moving to Denmark",
        description: "Everything you need to know about the logistics of moving.",
        subtopics: ["Visas & Permits", "Customs", "Moving Companies", "Checklist"]
    },
    housing: {
        title: "Housing",
        description: "Find your perfect home in Denmark.",
        subtopics: ["Renting", "Buying", "Utilities", "Housing Benefits"]
    },
    work: {
        title: "Work",
        description: "Navigating the Danish job market.",
        subtopics: ["Job Search", "Work Culture", "Taxes", "Unions"]
    },
    family: {
        title: "Family & Children",
        description: "Raising a family in Denmark.",
        subtopics: ["Daycare", "Schools", "Child Benefits", "Activities"]
    },
    "daily-life": {
        title: "Daily Life",
        description: "Groceries, transport, and more.",
        subtopics: ["Groceries", "Public Transport", "Biking", "Healthcare"]
    },
    education: {
        title: "Education",
        description: "Learning in Denmark.",
        subtopics: ["Public Schools", "Private Schools", "Universities", "Language Schools"]
    }
}

// --- THIS IS THE NEW FUNCTION YOU NEEDED ---
// This tells Next.js which "topic" pages to build
export async function generateStaticParams() {
    // Get all the keys from your topicsData (e.g., "moving", "housing", "work")
    const topicSlugs = Object.keys(topicsData);

    // Return them in the format Next.js expects
    return topicSlugs.map((slug) => ({
        topic: slug,
    }));
}
// ------------------------------------------


export default function TopicPage({ params }: { params: { topic: string } }) {
    const topic = topicsData[params.topic]

    if (!topic) {
        return notFound()
    }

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
                        href={`/${params.topic}/${subtopic.toLowerCase().replace(/\s+/g, '-')}`}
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
