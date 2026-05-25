import { Award, Globe, Users, Building2, CheckCircle } from 'lucide-react';

export default function AboutSRM() {
  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-white w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            About SRM University
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            A premier institution of higher learning with a legacy of excellence and innovation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              <strong>SRM University admission</strong> opens doors to a world of opportunities. Established with a vision to provide world-class education, SRM is a leading private university in India. Whether you are looking for <strong>SRM Chennai admission</strong> or other campuses, we offer a comprehensive range of programs in engineering, management, science, and humanities.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Prepare for <strong>SRM entrance 2026</strong> (SRMJEEE) to join a community of innovators. The university has consistently ranked among the top private universities in India and has been recognized for its outstanding placements, research contributions, and global collaborations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 order-1 lg:order-2">
            <div className="bg-blue-50 rounded-xl p-4 sm:p-6 text-center">
              <Award className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mx-auto mb-3 sm:mb-4 text-blue-600" />
              <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">NAAC</div>
              <div className="text-xs sm:text-sm text-gray-600">Accredited</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 sm:p-6 text-center">
              <Globe className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mx-auto mb-3 sm:mb-4 text-green-600" />
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">Multi-Campus</div>
              <div className="text-xs sm:text-sm text-gray-600">University</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 sm:p-6 text-center">
              <Users className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mx-auto mb-3 sm:mb-4 text-purple-600" />
              <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">85,000+</div>
              <div className="text-xs sm:text-sm text-gray-600">Students</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 sm:p-6 text-center">
              <Building2 className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mx-auto mb-3 sm:mb-4 text-orange-600" />
              <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">150+</div>
              <div className="text-xs sm:text-sm text-gray-600">Programs</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 lg:p-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            Key Achievements & Recognitions
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mb-3 sm:mb-4" />
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">NIRF Ranking</h4>
              <p className="text-gray-600 text-xs sm:text-sm">
                Ranked #12 in Engineering by NIRF (National Institutional Ranking Framework)
              </p>
            </div>
            <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mb-3 sm:mb-4" />
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Global Recognition</h4>
              <p className="text-gray-600 text-xs sm:text-sm">
                Partnerships with top international universities and global exchange programs
              </p>
            </div>
            <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mb-3 sm:mb-4" />
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Industry Partnerships</h4>
              <p className="text-gray-600 text-xs sm:text-sm">
                Collaborations with 600+ Fortune 500 companies for placements and research
              </p>
            </div>
            <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 mb-3 sm:mb-4" />
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Placement Excellence</h4>
              <p className="text-gray-600 text-xs sm:text-sm">
                98% placement rate with top recruiters including TCS, Infosys, Amazon, and more
              </p>
            </div>
            <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 mb-3 sm:mb-4" />
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Research & Innovation</h4>
              <p className="text-gray-600 text-xs sm:text-sm">
                State-of-the-art research labs and innovation centers
              </p>
            </div>
            <div className="bg-white rounded-lg p-5 sm:p-6 shadow-md">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-teal-600 mb-3 sm:mb-4" />
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Student Success</h4>
              <p className="text-gray-600 text-xs sm:text-sm">
                Alumni working in leading companies worldwide with exceptional career growth
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">
            Student Success Stories
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm sm:text-base">Priya Sharma</h4>
                  <p className="text-xs sm:text-sm text-gray-600">B.Tech CSE, 2023</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-700 italic leading-relaxed">
                "SRM's industry-focused curriculum and excellent faculty prepared me for my dream job at Google. The placement support was exceptional!"
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm sm:text-base">Arun Patel</h4>
                  <p className="text-xs sm:text-sm text-gray-600">MBA, 2022</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-700 italic leading-relaxed">
                "The career guidance and mentorship I received at SRM helped me land a role at Accenture with a 45% salary increase!"
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-lg border border-gray-100 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm sm:text-base">Nikita Desai</h4>
                  <p className="text-xs sm:text-sm text-gray-600">BBA, 2023</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-700 italic leading-relaxed">
                "SRM's flexible learning environment and industry connections helped me balance my studies while building my career at Flipkart."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

