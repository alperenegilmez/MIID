const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">ExpatDK</h3>
                        <p className="text-gray-300 text-sm">
                            Helping you navigate your new life in Denmark with ease.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Topics</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="/moving" className="hover:text-white">Moving</a></li>
                            <li><a href="/housing" className="hover:text-white">Housing</a></li>
                            <li><a href="/work" className="hover:text-white">Work</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="/tools" className="hover:text-white">Checklists</a></li>
                            <li><a href="/blog" className="hover:text-white">Blog</a></li>
                            <li><a href="/faq" className="hover:text-white">FAQ</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact</h3>
                        <p className="text-gray-300 text-sm">
                            info@expatdk.com
                        </p>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} ExpatDK. All rights reserved.
                </div>
            </div>
        </footer>
    )
}

export default Footer
