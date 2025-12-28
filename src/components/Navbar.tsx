import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-lg bg-opacity-80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <BookOpen className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                                MAPESAN
                            </span>
                        </Link>
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                            Beranda
                        </Link>
                        <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                            Tentang Kami
                        </Link>
                        <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                            Kontak
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
