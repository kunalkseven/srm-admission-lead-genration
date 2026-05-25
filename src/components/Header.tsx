import { Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-blue-900 text-white py-3 px-4 sm:px-6 lg:px-8 w-full fixed top-0 left-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-2">
        <div className="text-xl font-bold tracking-tight">
          SRM Admissions
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block text-sm font-medium text-blue-200">
            Admission Helpline:
          </span>
          <a 
            href="tel:+919958921049" 
            className="flex items-center gap-2 bg-yellow-400 text-blue-900 px-4 py-2 rounded-full font-bold text-sm hover:bg-yellow-300 transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4" />
            <span>+91 9958921049</span>
          </a>
        </div>
      </div>
    </header>
  );
}
