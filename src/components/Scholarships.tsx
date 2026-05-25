import { Award, DollarSign, Trophy, Target, Phone } from 'lucide-react';

export default function Scholarships() {
  const scholarships = [
    {
      icon: Trophy,
      title: 'Merit-Based Scholarships',
      description: 'Scholarships awarded based on academic performance in 10+2 or graduation',
      benefits: [
        'Up to 100% tuition fee waiver for top performers',
        'Minimum 90% aggregate required for full scholarship',
        '75-90% aggregate eligible for partial scholarships',
        'Renewable based on academic performance each year',
      ],
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      icon: Target,
      title: 'SRMJEEE Rank-Based Scholarships',
      description: 'Special scholarships for outstanding performance in SRM Joint Engineering Entrance Exam',
      benefits: [
        'Rank 1-100: 100% scholarship on tuition fees',
        'Rank 101-500: 75% scholarship on tuition fees',
        'Rank 501-1000: 50% scholarship on tuition fees',
        'Rank 1001-5000: 25% scholarship on tuition fees',
      ],
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: Award,
      title: 'Sports Scholarships',
      description: 'Scholarships for students with exceptional achievements in sports',
      benefits: [
        'Available for national and international level players',
        'Up to 100% scholarship based on sports credentials',
        'Additional support for training and competitions',
        'Recognition in university sports teams',
      ],
      color: 'from-green-400 to-green-600',
    },
    {
      icon: DollarSign,
      title: 'Need-Based Scholarships',
      description: 'Financial assistance for students from economically weaker sections',
      benefits: [
        'Income-based eligibility criteria',
        'Up to 50% fee waiver',
        'Documentation required for verification',
        'Renewable annually based on family income',
      ],
      color: 'from-purple-400 to-purple-600',
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-white w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            SRM University Scholarships 2026
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            <strong>SRM University scholarships</strong> are available to help deserving students. From <strong>SRM fee waiver</strong> schemes to merit-based aid, we support your academic journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {scholarships.map((scholarship, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 overflow-hidden border border-gray-100"
            >
              <div className={`bg-gradient-to-r ${scholarship.color} p-5 sm:p-6`}>
                <scholarship.icon className="w-10 h-10 sm:w-12 sm:h-12 text-white mb-3 sm:mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{scholarship.title}</h3>
                <p className="text-white/90 text-sm sm:text-base">{scholarship.description}</p>
              </div>

              <div className="p-5 sm:p-6">
                <h4 className="font-bold text-gray-900 mb-3 sm:mb-4 text-sm sm:text-base">Benefits:</h4>
                <ul className="space-y-2 sm:space-y-3">
                  {scholarship.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 sm:gap-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 text-xs sm:text-sm leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              How to Apply for Scholarships
            </h3>
            <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 px-4">
              Applying for scholarships at SRM University is simple. Follow these steps to maximize your chances of receiving financial assistance:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 text-left">
              <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-3 sm:mb-4 text-sm sm:text-base">
                  1
                </div>
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Check Eligibility</h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Review the eligibility criteria for each scholarship type to see which ones you qualify for.
                </p>
              </div>
              <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-3 sm:mb-4 text-sm sm:text-base">
                  2
                </div>
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Submit Application</h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Complete the scholarship application form along with your admission application.
                </p>
              </div>
              <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-3 sm:mb-4 text-sm sm:text-base">
                  3
                </div>
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Provide Documents</h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Submit required documents such as marksheets, certificates, income proof, etc.
                </p>
              </div>
              <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-3 sm:mb-4 text-sm sm:text-base">
                  4
                </div>
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Receive Confirmation</h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Get notified about your scholarship award during the admission process.
                </p>
              </div>
            </div>
            <div className="mt-6 sm:mt-8">
              <a
                href="tel:+919958921049"
                className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto inline-flex text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                Call for Scholarship
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

