import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';

// Shown for unknown URLs and project ids (e.g. an old or mistyped link)
export const NotFound = ({ message = 'This page does not exist.' }: { message?: string }) => (
    <div className="min-h-screen bg-black text-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-6">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">404</span>
            <h1 className="text-4xl md:text-5xl font-display font-semibold">Page not found</h1>
            <p className="text-gray-400 font-light max-w-md">{message}</p>
            <Link
                to="/"
                state={{ scrollTo: 'projects' }}
                className="mt-2 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
            >
                <ArrowLeft size={16} /> Back to projects
            </Link>
        </div>
    </div>
);
