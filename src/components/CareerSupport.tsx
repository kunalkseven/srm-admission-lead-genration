import { CheckCircle, FileText, Users, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { submitLead } from '../services/supabase';

export default function CareerSupport() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await submitLead({
        full_name: formData.name,
        email: '',
        phone: formData.phone,
        program: 'callback_request',
        source: 'career_support_form',
      });

      setMessage('We will contact you shortly! Check your phone for our call.');
      setFormData({ name: '', phone: '' });
    } catch (error) {
      setMessage('Error submitting form. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const supports = [
    {
      icon: FileText,
      title: 'Resume Building',
      description: 'Professional resume and portfolio creation assistance',
    },
    {
      icon: Users,
      title: 'Interview Preparation',
      description: 'Mock interviews and personalized feedback sessions',
    },
    {
      icon: Briefcase,
      title: 'Job Placement',
      description: 'Direct connections with 500+ hiring partners',
    },
    {
      icon: CheckCircle,
      title: 'Career Counseling',
      description: 'One-on-one guidance from industry mentors',
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
            Comprehensive Career Support
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-blue-100 max-w-3xl mx-auto px-4">
            We're committed to your success beyond graduation with dedicated career services
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          {supports.map((support, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-5 sm:p-6 border border-white/20 hover:bg-white/20 transition-all"
            >
              <support.icon className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400 mb-3 sm:mb-4" />
              <h3 className="text-base sm:text-lg font-bold mb-2">{support.title}</h3>
              <p className="text-blue-100 text-xs sm:text-sm">{support.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/20">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Start Your Journey Today</h3>
              <p className="text-blue-100 mb-4 sm:mb-6 text-sm sm:text-base">
                Join thousands of successful graduates who transformed their careers with our online programs.
                Apply now and take the first step towards your dream career.
              </p>
              <ul className="space-y-2 sm:space-y-3">
                <li className="flex items-center gap-2 sm:gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">No entrance exam required</span>
                </li>
                <li className="flex items-center gap-2 sm:gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Easy EMI options available</span>
                </li>
                <li className="flex items-center gap-2 sm:gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Scholarship opportunities</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 text-gray-900 order-1 lg:order-2">
              <h4 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Request a Callback</h4>
              <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-yellow-400 text-blue-900 px-6 py-3 sm:py-4 rounded-lg font-bold hover:bg-yellow-300 disabled:bg-gray-400 transition-colors text-sm sm:text-base"
                >
                  {loading ? 'Processing...' : 'Request Callback'}
                </button>
              </form>

              {message && (
                <div className={`text-center text-xs sm:text-sm font-semibold mt-4 ${
                  message.includes('shortly') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
