import { Briefcase, Code, BookOpen, ArrowRight, Cpu, GraduationCap } from 'lucide-react';

export default function Programs() {
  const programs = [
    {
      icon: Cpu,
      title: 'B.Tech',
      subtitle: 'Bachelor of Technology',
      duration: '4 Years',
      eligibility: '10+2 with Physics, Chemistry, Mathematics',
      specializations: ['Computer Science & AI', 'Data Science & ML', 'IoT & Embedded Systems', 'Robotics & Automation', 'Cloud Computing'],
      description: 'Industry-ready engineers with 98% placement rate',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: GraduationCap,
      title: 'MBA',
      subtitle: 'Master of Business Administration',
      duration: '2 Years',
      eligibility: 'Bachelor\'s degree in any discipline',
      specializations: ['Business Analytics', 'Finance', 'Marketing', 'Operations', 'Human Resources'],
      description: 'Transform your career trajectory with global MBA',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Code,
      title: 'BCA',
      subtitle: 'Bachelor of Computer Applications',
      duration: '3 Years',
      eligibility: '10+2 with Mathematics',
      specializations: ['Full-Stack Web Development', 'Cybersecurity', 'Cloud Architecture', 'Data Analytics'],
      description: 'Developer-ready graduates hired by top tech companies',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: BookOpen,
      title: 'B.Sc',
      subtitle: 'Bachelor of Science',
      duration: '3 Years',
      eligibility: '10+2 with Science stream',
      specializations: ['Data Science', 'Biotechnology', 'Chemistry', 'Physics', 'Mathematics'],
      description: 'Build a strong foundation in scientific research and applications',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Cpu,
      title: 'M.Tech',
      subtitle: 'Master of Technology',
      duration: '2 Years',
      eligibility: 'B.Tech/B.E. in relevant field',
      specializations: ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering'],
      description: 'Advanced engineering specialization for career growth',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: Briefcase,
      title: 'BBA',
      subtitle: 'Bachelor of Business Administration',
      duration: '3 Years',
      eligibility: '10+2 in any stream',
      specializations: ['Finance & Banking', 'Digital Marketing & E-commerce', 'Supply Chain Management', 'Business Analytics'],
      description: 'Future business leaders mentored by industry experts',
      color: 'from-red-500 to-red-600',
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-white w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            SRM University Courses & Programs
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Explore our comprehensive range of <strong>SRM University courses</strong> designed for your success. From <strong>SRM B.Tech admission 2026</strong> to management and science programs, we offer world-class education.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 overflow-hidden border border-gray-100 flex flex-col"
            >
              <div className={`bg-gradient-to-r ${program.color} p-4 sm:p-6 flex-shrink-0`}>
                <program.icon className="w-10 h-10 sm:w-12 sm:h-12 text-white mb-3 sm:mb-4" />
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{program.title}</h3>
                <p className="text-white/90 text-sm sm:text-base">{program.subtitle}</p>
              </div>

              <div className="p-4 sm:p-6 flex flex-col flex-grow">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-xs sm:text-sm text-gray-600">Duration</span>
                    <span className="font-semibold text-gray-900 text-xs sm:text-sm">{program.duration}</span>
                  </div>
                  <div className="py-2">
                    <p className="text-xs text-gray-500 mb-2 font-medium">Eligibility:</p>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{program.eligibility}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 italic mb-4 min-h-[2.5rem] sm:min-h-[3rem]">{program.description}</p>

                <div className="mb-4 sm:mb-6 flex-grow">
                  <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-xs sm:text-sm">Specializations:</h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {program.specializations.map((spec, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-gray-700 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#admission-guidance"
                  className="w-full bg-gray-900 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 mt-auto cursor-pointer text-sm sm:text-base"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById('admission-guidance');
                    if (element) {
                      // Smooth scroll to the form section
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      // Focus on the first input field after scrolling completes
                      setTimeout(() => {
                        const firstInput = element.querySelector('input[name="fullName"]') as HTMLInputElement;
                        if (firstInput) {
                          firstInput.focus({ preventScroll: true });
                        }
                      }, 600);
                    }
                  }}
                >
                  View Details
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
