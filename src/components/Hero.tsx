import { GraduationCap, Award, Clock, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { submitLead } from '../services/supabase';

export default function Hero() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set target date: August 1, 2026 at 11:59:59 PM
    const targetDate = new Date('2026-01-01T23:59:59').getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
      }
    };

    // Calculate immediately
    calculateTimeLeft();

    // Update every second
    const timer = setInterval(calculateTimeLeft, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await submitLead({
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        program: formData.program,
        source: 'hero_form',
      });

      setMessage('Thank you! Our admission counselor will contact you within 24 hours.');
      setFormData({ fullName: '', email: '', phone: '', program: '' });
    } catch (error) {
      setMessage('Error submitting form. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden min-h-screen w-full">
      <div className="absolute inset-0 bg-black opacity-10"></div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-24 sm:pb-12 sm:pt-28 lg:pb-20 lg:pt-32 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          <div className="space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-blue-900 px-3 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm">
              <Award className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="whitespace-nowrap">UGC Entitled & AICTE Approved</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              SRM Admission 2026 – Apply for SRM University Admission
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-blue-100 leading-relaxed">
              Secure your future at India's top-ranked institution. Applications are now open for <strong>SRM Admission 2026</strong> across all campuses including <strong>SRM Chennai</strong>, NCR, and AP. Join us for world-class education, outstanding <strong>SRM placements</strong>, and global exposure.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+919958921049"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-white/20 transition-all shadow-lg"
              >
                Admissions
              </a>
              <a
                href="tel:+919958921049"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-white/20 transition-all shadow-lg"
              >
                Registration
              </a>
              <a
                href="tel:+919958921049"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-white/20 transition-all shadow-lg"
              >
                PhD | Admission India
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm">Top-ranked private university</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm">100% placement assistance</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm">Scholarships for merit students</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm">Modern infrastructure & labs</span>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href="https://chat.whatsapp.com/DUTlcWiTzgfArfsp0fPNHg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-yellow-400 text-blue-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  Get Whatsapp Updates
                </a>

                <a
                  href="tel:+919958921049"
                  className="bg-white text-blue-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="whitespace-nowrap">Get Enquiry Call</span>
                </a>
              </div>

              <p className="text-xs sm:text-sm text-blue-100">
                Limited seats – Early applications open for 2026 intake
              </p>
            </div>


            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white/20">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                <span className="text-xs sm:text-sm font-semibold">Admissions Closing Soon – Limited Seats Filling Fast</span>
                <div className="flex gap-2 w-full sm:w-auto justify-between sm:justify-start">
                  <div className="bg-white/20 px-2 sm:px-3 py-2 rounded text-center flex-1 sm:flex-none min-w-[50px] sm:min-w-[60px]">
                    <div className="font-bold text-base sm:text-lg">{String(timeLeft.days).padStart(2, '0')}</div>
                    <div className="text-xs">Days</div>
                  </div>
                  <div className="bg-white/20 px-2 sm:px-3 py-2 rounded text-center flex-1 sm:flex-none min-w-[50px] sm:min-w-[60px]">
                    <div className="font-bold text-base sm:text-lg">{String(timeLeft.hours).padStart(2, '0')}</div>
                    <div className="text-xs">Hours</div>
                  </div>
                  <div className="bg-white/20 px-2 sm:px-3 py-2 rounded text-center flex-1 sm:flex-none min-w-[50px] sm:min-w-[60px]">
                    <div className="font-bold text-base sm:text-lg">{String(timeLeft.minutes).padStart(2, '0')}</div>
                    <div className="text-xs">Mins</div>
                  </div>
                  <div className="bg-white/20 px-2 sm:px-3 py-2 rounded text-center flex-1 sm:flex-none min-w-[50px] sm:min-w-[60px] hidden sm:block">
                    <div className="font-bold text-base sm:text-lg">{String(timeLeft.seconds).padStart(2, '0')}</div>
                    <div className="text-xs">Secs</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative w-full mt-8 lg:mt-0" id="admission-guidance">
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-4 sm:space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Get Free Admission Guidance</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Chat with our admissions counselor to explore your options</p>

              <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 text-sm sm:text-base"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 text-sm sm:text-base"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 text-sm sm:text-base"
                />
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 text-sm sm:text-base"
                >
                  <option value="">Select Program</option>
                  <option value="btech">B.Tech</option>
                  <option value="mba">MBA</option>
                  <option value="bca">BCA</option>
                  <option value="bsc">B.Sc</option>
                  <option value="mtech">M.Tech</option>
                  <option value="bba">BBA</option>
                  <option value="bcom">B.Com</option>
                  <option value="ba">BA</option>
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white px-6 py-3 sm:py-4 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400 transition-colors text-sm sm:text-base"
                >
                  {loading ? 'Submitting...' : 'Submit & Get Guidance'}
                </button>
              </form>

              {message && (
                <div className={`text-center text-xs sm:text-sm font-semibold ${message.includes('Thank you') ? 'text-green-600' : 'text-red-600'
                  }`}>
                  {message}
                </div>
              )}

              <p className="text-xs text-gray-500 text-center">
                By submitting, you agree to our Terms & Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
