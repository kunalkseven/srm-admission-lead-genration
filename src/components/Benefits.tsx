import { Clock, DollarSign, Video, FileText, Award, Laptop, Users, Building2, Globe, Briefcase } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Award,
      title: 'Top-Ranked University',
      description: 'Ranked #12 in Engineering by NIRF, recognized as one of India\'s top private universities',
    },
    {
      icon: Briefcase,
      title: '100% Placement Assistance',
      description: 'Dedicated placement cell with 600+ company connections ensuring career success',
    },
    {
      icon: DollarSign,
      title: 'Scholarships for Merit Students',
      description: 'Merit-based, SRMJEEE rank-based, and sports scholarships available for deserving students',
    },
    {
      icon: Building2,
      title: 'Modern Infrastructure & Labs',
      description: 'State-of-the-art labs, research centers, and cutting-edge technology facilities',
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Learn from industry practitioners, global mentors, and experienced academicians',
    },
    {
      icon: Globe,
      title: 'Global Recognition',
      description: 'NAAC accredited, UGC recognized, and partnerships with international universities',
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-gray-100 w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Why Choose SRM University?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Discover the advantages of studying at one of India's top-ranked private universities
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="bg-blue-100 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                <benefit.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-blue-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{benefit.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
