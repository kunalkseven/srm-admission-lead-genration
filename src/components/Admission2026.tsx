import { Calendar, CheckCircle, FileText, Clock, ArrowRight, ClipboardList } from 'lucide-react';
import { useState } from 'react';
import { submitLead } from '../services/supabase';

export default function Admission2026() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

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
        source: 'admission_2026_form',
      });

      setMessage('Thank you! We will contact you with admission details soon.');
      setFormData({ fullName: '', email: '', phone: '', program: '' });
    } catch (error) {
      setMessage('Error submitting form. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      number: '1',
      title: 'Application Submission',
      description: 'Fill out the online application form with your personal and academic details',
      icon: FileText,
    },
    {
      number: '2',
      title: 'Entrance Exam (SRMJEEE)',
      description: 'Appear for SRMJEEE (SRM Joint Engineering Entrance Exam) for engineering courses',
      icon: ClipboardList,
    },
    {
      number: '3',
      title: 'Document Verification',
      description: 'Submit required documents for verification (marksheets, certificates, etc.)',
      icon: CheckCircle,
    },
    {
      number: '4',
      title: 'Counseling & Seat Allocation',
      description: 'Participate in counseling session and get your seat allocated based on rank',
      icon: Calendar,
    },
    {
      number: '5',
      title: 'Fee Payment & Admission',
      description: 'Complete fee payment and secure your admission for 2026 intake',
      icon: CheckCircle,
    },
  ];

  const eligibilityCriteria = [
    {
      program: 'B.Tech',
      criteria: '10+2 with Physics, Chemistry, and Mathematics with minimum 50% aggregate',
    },
    {
      program: 'MBA',
      criteria: 'Bachelor\'s degree in any discipline with minimum 50% aggregate',
    },
    {
      program: 'BCA',
      criteria: '10+2 with Mathematics with minimum 50% aggregate',
    },
    {
      program: 'B.Sc',
      criteria: '10+2 with Science stream (Physics, Chemistry, Biology/Mathematics) with minimum 50%',
    },
    {
      program: 'M.Tech',
      criteria: 'B.Tech/B.E. in relevant field with minimum 60% aggregate',
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-50 to-blue-100 w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            SRM Admission 2026 Process
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Start your journey to success with <strong>SRM University admission</strong>. Follow our simple process for <strong>SRMJEEE 2026</strong> and secure your seat for the upcoming academic session.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 sm:mb-16">
          <div className="order-2 lg:order-1">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              Step-by-Step Admission Process
            </h3>
            <div className="space-y-4 sm:space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-base sm:text-lg">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 flex-wrap">
                      <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0" />
                      <h4 className="text-lg sm:text-xl font-bold text-gray-900">{step.title}</h4>
                    </div>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 order-1 lg:order-2">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Register Now</h3>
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
              </select>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white px-6 py-3 sm:py-4 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                {loading ? 'Processing...' : 'Register Now'}
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </form>

            {message && (
              <div className={`text-center text-xs sm:text-sm font-semibold mt-4 ${message.includes('Thank you') ? 'text-green-600' : 'text-red-600'
                }`}>
                {message}
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 flex-shrink-0" />
              <span>Eligibility Criteria</span>
            </h3>
            <div className="space-y-3 sm:space-y-4">
              {eligibilityCriteria.map((item, index) => (
                <div key={index} className="border-l-4 border-blue-600 pl-3 sm:pl-4">
                  <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">{item.program}</h4>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{item.criteria}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 flex-shrink-0" />
              <span>Important Dates</span>
            </h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 border-b border-gray-200 pb-3">
                <span className="text-gray-700 font-semibold text-sm sm:text-base">Application Start Date</span>
                <span className="text-blue-600 font-bold text-sm sm:text-base">January 2026</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 border-b border-gray-200 pb-3">
                <span className="text-gray-700 font-semibold text-sm sm:text-base">SRMJEEE Exam Date</span>
                <span className="text-blue-600 font-bold text-sm sm:text-base">April – May 2026</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 border-b border-gray-200 pb-3">
                <span className="text-gray-700 font-semibold text-sm sm:text-base">Counseling Dates</span>
                <span className="text-blue-600 font-bold text-sm sm:text-base">June – July 2026</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 border-b border-gray-200 pb-3">
                <span className="text-gray-700 font-semibold text-sm sm:text-base">Admission Deadline</span>
                <span className="text-blue-600 font-bold text-sm sm:text-base">August 2026</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                <span className="text-gray-700 font-semibold text-sm sm:text-base">Academic Session Begins</span>
                <span className="text-blue-600 font-bold text-sm sm:text-base">September 2026</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-4">
            <ClipboardList className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400 flex-shrink-0" />
            <h3 className="text-2xl sm:text-3xl font-bold">SRMJEEE - SRM Joint Engineering Entrance Exam</h3>
          </div>
          <p className="text-blue-100 text-base sm:text-lg mb-6 leading-relaxed">
            For engineering courses (B.Tech), students need to appear for SRMJEEE. This entrance exam evaluates your knowledge in Physics, Chemistry, and Mathematics. Based on your SRMJEEE rank, you'll be eligible for admission and scholarships.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-bold mb-2 text-sm sm:text-base">Exam Pattern</h4>
              <p className="text-xs sm:text-sm text-blue-100">Multiple Choice Questions in Physics, Chemistry, and Mathematics</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-bold mb-2 text-sm sm:text-base">Duration</h4>
              <p className="text-xs sm:text-sm text-blue-100">2.5 hours with 125 questions</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 sm:col-span-2 lg:col-span-1">
              <h4 className="font-bold mb-2 text-sm sm:text-base">Registration</h4>
              <p className="text-xs sm:text-sm text-blue-100">Online registration opens in January 2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

