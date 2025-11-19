import { Users, BookOpen, Trophy, Briefcase } from 'lucide-react';

export default function Stats() {
  const stats = [
    { icon: Users, value: '85,000+', label: 'Active Students' },
    { icon: BookOpen, value: '150+', label: 'Degree Programs' },
    { icon: Trophy, value: '#12', label: 'NIRF Ranking (Engineering)' },
    { icon: Briefcase, value: '600+', label: 'Fortune 500 Companies' },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 py-12 sm:py-16 w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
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
      </div>
    </div>
  );
}
