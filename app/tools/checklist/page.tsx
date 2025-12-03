'use client'

import { useState } from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

const initialChecklist = [
    { id: 1, text: "Apply for a residence permit", category: "Before Moving", checked: false },
    { id: 2, text: "Find temporary housing", category: "Before Moving", checked: false },
    { id: 3, text: "Register for CPR number", category: "Arrival", checked: false },
    { id: 4, text: "Open a bank account", category: "Arrival", checked: false },
    { id: 5, text: "Get a NemID/MitID", category: "Arrival", checked: false },
    { id: 6, text: "Choose a doctor", category: "Arrival", checked: false },
    { id: 7, text: "Sign up for language school", category: "Settling In", checked: false },
    { id: 8, text: "Get insurance (indbo, ulykke)", category: "Settling In", checked: false },
]

export default function ChecklistPage() {
    const [checklist, setChecklist] = useState(initialChecklist)

    const toggleItem = (id: number) => {
        setChecklist(checklist.map(item =>
            item.id === id ? { ...item, checked: !item.checked } : item
        ))
    }

    const progress = Math.round((checklist.filter(i => i.checked).length / checklist.length) * 100)

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Moving Checklist</h1>
            <p className="text-xl text-gray-600 mb-12">Track your moving progress with this interactive checklist.</p>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 bg-gray-50">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>
                        <span className="text-primary-600 font-bold">{progress}% Complete</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-primary-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>

                <div className="divide-y divide-gray-100">
                    {checklist.map((item) => (
                        <div
                            key={item.id}
                            className={`p-4 flex items-center cursor-pointer hover:bg-gray-50 transition-colors ${item.checked ? 'bg-primary-50' : ''}`}
                            onClick={() => toggleItem(item.id)}
                        >
                            <div className={`mr-4 ${item.checked ? 'text-primary-600' : 'text-gray-300'}`}>
                                {item.checked ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                            </div>
                            <div>
                                <p className={`font-medium ${item.checked ? 'text-gray-500 line-through' : 'text-gray-900'}`}>{item.text}</p>
                                <p className="text-xs text-gray-400">{item.category}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
