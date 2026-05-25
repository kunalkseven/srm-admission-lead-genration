import { TrendingUp, Users, Briefcase, Award, Building2, Star, DollarSign } from 'lucide-react';

export default function Placements() {
  const stats = [
    { icon: TrendingUp, value: '98%', label: 'Placement Rate' },
    { icon: Briefcase, value: '₹45 LPA', label: 'Highest Package' },
    { icon: DollarSign, value: '₹6.5 LPA', label: 'Average Package' },
    { icon: Building2, value: '600+', label: 'Top Recruiters' },
  ];

  const recruiters = [
    { name: 'TCS', logo: 'TCS' },
    { name: 'Infosys', logo: 'Infosys' },
    { name: 'Amazon', logo: 'Amazon' },
    { name: 'Microsoft', logo: 'Microsoft' },
    { name: 'Google', logo: 'Google' },
    { name: 'Accenture', logo: 'Accenture' },
    { name: 'Wipro', logo: 'Wipro' },
    { name: 'IBM', logo: 'IBM' },
    { name: 'Cognizant', logo: 'Cognizant' },
    { name: 'HCL', logo: 'HCL' },
    { name: 'Capgemini', logo: 'Capgemini' },
    { name: 'Tech Mahindra', logo: 'Tech Mahindra' },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      program: 'B.Tech CSE, 2023',
      company: 'Google',
      role: 'Software Engineer',
      rating: 5,
      quote: 'SRM\'s curriculum and industry mentorship prepared me perfectly for tech interviews. Got placed 6 months before graduation with an amazing package!',
      image: '👩‍💻',
    },
    {
      name: 'Arun Patel',
      program: 'MBA, 2022',
      company: 'Accenture',
      role: 'Business Analyst',
      rating: 5,
      quote: 'The career support I received was exceptional. Landed my dream role with a 45% salary jump! The placement cell was very supportive throughout the process.',
      image: '👨‍💼',
    },
    {
      name: 'Nikita Desai',
      program: 'BBA, 2023',
      company: 'Flipkart',
      role: 'Digital Marketing Manager',
      rating: 5,
      quote: 'Flexible learning allowed me to work part-time while studying. Now managing a 5-person team! SRM\'s industry connections really helped.',
      image: '👩‍💼',
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-gray-100 w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            SRM University Placement
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            <strong>SRM University placement</strong> records are outstanding with top global recruiters. Secure your future with our industry-focused training and 98% placement rate.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-md hover:shadow-xl transition-shadow"
            >
              <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mx-auto mb-3 sm:mb-4 text-blue-600" />
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-600 leading-tight">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-12 sm:mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">
            Top Recruiters
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {recruiters.map((recruiter, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-4 sm:p-6 shadow-md hover:shadow-xl transition-all flex items-center justify-center border border-gray-200 min-h-[80px] sm:min-h-[100px]"
              >
                <span className="text-gray-700 font-semibold text-xs sm:text-sm text-center">{recruiter.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 sm:p-8 lg:p-12 text-white mb-12 sm:mb-16">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
              Career Guidance & Internships
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-5 sm:p-6">
                <Briefcase className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400 mb-3 sm:mb-4" />
                <h4 className="font-bold text-base sm:text-lg mb-2">Placement Assistance</h4>
                <p className="text-blue-100 text-xs sm:text-sm">
                  Dedicated placement cell with 600+ company connections for guaranteed placements
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-5 sm:p-6">
                <Users className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400 mb-3 sm:mb-4" />
                <h4 className="font-bold text-base sm:text-lg mb-2">Career Counseling</h4>
                <p className="text-blue-100 text-xs sm:text-sm">
                  Personalized career guidance and mentorship from industry experts
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-5 sm:p-6 sm:col-span-2 lg:col-span-1">
                <Award className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400 mb-3 sm:mb-4" />
                <h4 className="font-bold text-base sm:text-lg mb-2">Internships</h4>
                <p className="text-blue-100 text-xs sm:text-sm">
                  Industry internships with top companies to gain real-world experience
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">
            Success Stories
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-3 sm:gap-4 mb-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                    {testimonial.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">{testimonial.name}</h4>
                    <p className="text-xs sm:text-sm text-gray-600">{testimonial.program}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">
                    <span className="font-semibold">{testimonial.role}</span> at{' '}
                    <span className="font-semibold text-blue-600">{testimonial.company}</span>
                  </p>
                </div>
                <p className="text-gray-700 italic text-xs sm:text-sm leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

