import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found | Aurevix AI',
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-burgundy-dark to-burgundy text-white px-4">
      <div className="max-w-2xl text-center">
        <div className="text-gold font-heading font-bold text-8xl md:text-9xl mb-6 opacity-80">
          404
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
          Page Not Found
        </h1>
        <p className="text-xl text-cream/80 mb-10 max-w-lg mx-auto">
          The intelligence you are looking for seems to have been moved or no longer exists.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/" 
            className="px-8 py-4 rounded-full font-bold bg-gold text-burgundy-dark hover:bg-white transition-colors flex items-center w-full sm:w-auto justify-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
          </Link>
          <Link 
            href="/services" 
            className="px-8 py-4 rounded-full font-bold border border-cream/30 hover:bg-white/5 transition-colors flex items-center w-full sm:w-auto justify-center"
          >
            <Search className="w-5 h-5 mr-2" /> Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
