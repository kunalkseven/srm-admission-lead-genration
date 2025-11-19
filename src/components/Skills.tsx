import { Brain, TrendingUp, Users, Target, Lightbulb, BarChart } from 'lucide-react';

export default function Skills() {
  const skills = [
    {
      icon: Brain,
      title: 'Critical Thinking',
      description: 'Develop analytical and problem-solving abilities',
    },
    {
      icon: TrendingUp,
      title: 'Data Analytics',
      description: 'Master data-driven decision making',
    },
    {
      icon: Users,
      title: 'Leadership',
      description: 'Build team management and leadership skills',
    },
    {
      icon: Target,
      title: 'Strategic Planning',
      description: 'Learn business strategy and planning',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Foster creative thinking and innovation',
    },
    {
      icon: BarChart,
      title: 'Business Acumen',
      description: 'Understand market dynamics and business operations',
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-white w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Industry-Relevant Skills at SRM University
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Gain practical skills that employers are looking for. <strong>SRM University curriculum</strong> is designed to make you industry-ready.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-blue-50 to-white rounded-xl p-5 sm:p-6 border border-blue-100 hover:border-blue-300 transition-all hover:shadow-lg"
            >
              <skill.icon className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 mb-3 sm:mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{skill.title}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
