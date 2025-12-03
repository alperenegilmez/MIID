import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Make It In Denmark',
    description: 'Your guide to moving and living in Denmark',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <div className="flex flex-col min-h-screen">
                    <div className="bg-yellow-100 border-b border-yellow-200 p-2 text-center text-sm text-yellow-800">
                        This is is an unofficial support site for people planning to move to Denmark. This site is in no way affiliated with the country of Denmark or its official authorities.
                    </div>
                    <Navbar />
                    <main className="flex-grow">
                        {children}
                    </main>
                    <Footer />
                </div>
            </body>
        </html>
    )
}
