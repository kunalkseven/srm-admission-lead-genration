import { Phone } from 'lucide-react';
import { useState } from 'react';
import { submitLead } from '../services/supabase';

export default function FAQ() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        question: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
                program: 'FAQ Query',
                source: 'faq_form',
            });

            setMessage('Thank you! Our team will contact you within 24 hours.');
            setFormData({ fullName: '', email: '', phone: '', question: '' });
        } catch (error) {
            setMessage('Error submitting query. Please try again.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const faqs = [
        {
            question: 'What is the last date for SRM Admission 2026?',
            answer: 'The admission deadline for SRM University Admission 2026 is August 2026. However, we strongly recommend applying early as seats fill up quickly based on merit and entrance exam performance.'
        },
        {
            question: 'What is SRMJEEE 2026?',
            answer: 'SRMJEEE (SRM Joint Engineering Entrance Exam) 2026 is the entrance examination for admission to B.Tech programs at SRM University.  The exam evaluates candidates in Physics, Chemistry, and Mathematics/Biology. Exam dates are scheduled for April-May 2026.'
        },
        {
            question: 'How do I apply for SRM University admission 2026?',
            answer: 'You can apply directly through this portal. Fill out the application form, appear for SRMJEEE 2026 (for B.Tech), attend counseling, and complete document verification. Contact us at +91 99589 21049 for assistance.'
        },
        {
            question: 'What are the eligibility criteria for SRM Admission 2026?',
            answer: 'For B.Tech: 10+2 with Physics, Chemistry, and Mathematics (minimum 50% aggregate). For MBA: Bachelor\'s degree in any discipline (minimum 50%). For other programs, specific eligibility criteria apply.'
        },
        {
            question: 'Does SRM University offer scholarships for 2026 intake?',
            answer: 'Yes! SRM offers multiple scholarships: Merit-based (up to 100% tuition fee waiver), SRMJEEE rank-based scholarships, sports scholarships, and need-based financial aid. Early applicants have better chances.'
        },
        {
            question: 'What is the fee structure for SRM University 2026?',
            answer: 'Fee structure varies by program. B.Tech fees range from ₹2.5-3.5 lakhs per year, MBA fees are approximately ₹4-5 lakhs per year. Contact our admissions team for detailed fee information and scholarship opportunities.'
        },
        {
            question: 'What is the placement record at SRM University?',
            answer: 'SRM University boasts a 98% placement rate with the highest package of ₹45 LPA and average package of ₹6.5 LPA. Top recruiters include Google, Microsoft, Amazon, TCS, Infosys, and 600+ Fortune 500 companies.'
        },
        {
            question: 'Which campus should I choose - Chennai, NCR, or AP?',
            answer: 'SRM Chennai (Kattankulathur) is the main campus with the most programs and best placement records. NCR and AP campuses also offer quality education. Your choice depends on location preference and program availability.'
        },
        {
            question: 'Is SRM University UGC approved?',
            answer: 'Yes, SRM University is UGC entitled, AICTE approved, and NAAC accredited. It is ranked #12 in Engineering by NIRF and recognized globally for its academic excellence.'
        },
        {
            question: 'Can I get direct admission to SRM University without SRMJEEE?',
            answer: 'For B.Tech programs, SRMJEEE is mandatory. However, for other programs like MBA, BBA, BCA, direct admission may be possible based on qualifying exam scores. Contact us for program-specific admission criteria.'
        }
    ];

    return (
        <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-gray-100 w-full">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                        Frequently Asked Questions - SRM Admission 2026
                    </h2>
                    <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                        Get answers to commonly asked questions about <strong>SRM University admission 2026</strong>, SRMJEEE 2026, eligibility, and more.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
                    <div className="space-y-4">
                        {faqs.slice(0, 5).map((faq, index) => (
                            <details
                                key={index}
                                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow group"
                            >
                                <summary className="cursor-pointer p-5 sm:p-6 font-semibold text-gray-900 text-sm sm:text-base hover:text-blue-600 transition-colors">
                                    {faq.question}
                                </summary>
                                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-700 text-xs sm:text-sm leading-relaxed">
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>

                    <div className="space-y-4">
                        {faqs.slice(5).map((faq, index) => (
                            <details
                                key={index}
                                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow group"
                            >
                                <summary className="cursor-pointer p-5 sm:p-6 font-semibold text-gray-900 text-sm sm:text-base hover:text-blue-600 transition-colors">
                                    {faq.question}
                                </summary>
                                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-700 text-xs sm:text-sm leading-relaxed">
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 max-w-2xl mx-auto">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 text-center">
                        Still Have Questions?
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base mb-6 text-center">
                        Our admission counselors are here to help. Submit your query or call us directly.
                    </p>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        />
                        <textarea
                            name="question"
                            placeholder="Your Question"
                            value={formData.question}
                            onChange={handleChange}
                            required
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 resize-none"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white px-6 py-3 sm:py-4 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2"
                        >
                            <Phone className="w-5 h-5" />
                            {loading ? 'Submitting...' : 'Submit Question'}
                        </button>
                    </form>

                    {message && (
                        <div className={`text-center text-sm font-semibold mt-4 ${message.includes('Thank you') ? 'text-green-600' : 'text-red-600'}`}>
                            {message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
