import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
          <div>
            <h3 className="text-white text-base sm:text-lg font-bold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors text-sm sm:text-base">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors text-sm sm:text-base">Programs</a></li>
              <li><a href="#" className="hover:text-white transition-colors text-sm sm:text-base">Admissions</a></li>
              <li><a href="#" className="hover:text-white transition-colors text-sm sm:text-base">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-base sm:text-lg font-bold mb-3 sm:mb-4">Programs</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors text-sm sm:text-base">BBA Online</a></li>
              <li><a href="#" className="hover:text-white transition-colors text-sm sm:text-base">BCA Online</a></li>
              <li><a href="#" className="hover:text-white transition-colors text-sm sm:text-base">B.Com Online</a></li>
              <li><a href="#" className="hover:text-white transition-colors text-sm sm:text-base">BA Online</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-base sm:text-lg font-bold mb-3 sm:mb-4">Contact SRM University</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base">+91 99589 21049</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base break-all">admissions@srmadmission2026.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base">SRM University, Kattankulathur, Chennai, Tamil Nadu 603203</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-base sm:text-lg font-bold mb-3 sm:mb-4">Follow Us</h3>
            <div className="flex gap-3 sm:gap-4">
              <a href="https://www.facebook.com/SRMUniversityOfficial" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="https://twitter.com/SRM_Univ" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded-full hover:bg-blue-400 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="https://www.linkedin.com/school/srm-university" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded-full hover:bg-blue-700 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="https://www.instagram.com/SRMUniversityOfficial" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-xs sm:text-sm">
          <p>&copy; 2026 SRM University Admission. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 mt-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
