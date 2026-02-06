import { Mail, ExternalLink, Users, Award, BookOpen } from 'lucide-react';

export function AboutView() {
  const teamMembers = [
    {
      name: 'Arya Parab',
      role: 'Project Lead & Hardware',
      email: 'arya.parab@vit.edu.in',
      linkedin: 'https://www.linkedin.com/in/arya-parab-830254349/',
    },
    {
      name: 'Khushi Gaurkar',
      role: 'Software',
      email: 'khushi.gaurkar@vit.edu.in',
      linkedin: 'www.linkedin.com/in/khushigaurkar',
    },
    {
      name: 'Divya Bhor',
      role: 'Design and integration',
      email: 'divya.bhor@vit.edu.in',
      linkedin: 'linkedin.com/in/snehareddy',
    },
    {
      name: 'Parnavi.Rane',
      role: 'software',
      email: 'parnavi.rane@vit.edu.in',
      linkedin: 'linkedin.com/in/arjunmehta',
    },
     {
      name: 'Adithya Achary',
      role: 'Hardware',
      email: 'adithya.achary@vit.edu.in',
      linkedin: 'linkedin.com/in/arjunmehta',
    },
     {
      name: 'Sellora.Panda',
      role: 'Design and integration',
      email: 'Sellora.panda@vit.edu.in',
      linkedin: 'linkedin.com/in/arjunmehta',
    },
  ];

  const mentors = [
    {
      name: 'Prof.Dhananjay Patel',
      role: 'Project Guide',
      organization: 'Vidyalankar Institute Of Technology',
      email: 'dhananjay.patel@vit.edu.in',
    },
    {
      name: 'Prof.Vinita Bhandiwad',
      role: 'Project Guide',
      organization: 'Vidyalankar Institute Of Technology',
      email: 'vinita.bhandiwad@vit.edu.in',
    },
  ];

  return (
    <div className="p-8 bg-[#F6F8F7] min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#1F2937] mb-4">About the Project</h1>
          <p className="text-lg text-[#6B7280]">
            Smart AI-Based Waste Management System for a cleaner, greener future
          </p>
        </div>

        {/* Project Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#2E7D32]" />
            </div>
            <h2 className="text-2xl font-semibold text-[#1F2937]">Project Overview</h2>
          </div>
          <div className="space-y-4 text-[#1F2937]">
            <p>
              The Smart AI-Based Waste Management System is a cutting-edge IoT and AI-powered solution developed 
              to revolutionize urban waste collection and management. This government-funded initiative aims to 
              create cleaner, more sustainable cities through intelligent monitoring and data-driven decision making.
            </p>
            <p>
              Our system employs advanced sensors installed in waste bins across multiple locations to monitor fill 
              levels, battery status, and waste types in real-time. Using artificial intelligence algorithms, the 
              system predicts optimal collection schedules, reducing unnecessary trips and minimizing carbon emissions.
            </p>
            <p>
              Key features include automated notifications to municipal authorities when bins reach critical capacity, 
              comprehensive analytics dashboards for tracking waste patterns, and integration with existing municipal 
              infrastructure. The project demonstrates how technology can significantly improve urban services while 
              promoting environmental sustainability.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-gray-200">
              <div>
                <h3 className="font-semibold text-[#1F2937] mb-2">🎯 Objectives</h3>
                <ul className="text-sm space-y-1 text-[#6B7280]">
                  <li>• Optimize waste collection routes</li>
                  <li>• Reduce operational costs by 30%</li>
                  <li>• Minimize environmental impact</li>
                  <li>• Improve citizen satisfaction</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#1F2937] mb-2">🔧 Technologies</h3>
                <ul className="text-sm space-y-1 text-[#6B7280]">
                  <li>• IoT Sensors & Hardware</li>
                  <li>• AI/ML Algorithms</li>
                  <li>• Cloud Infrastructure</li>
                  <li>• Real-time Data Analytics</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#1F2937] mb-2">📊 Impact</h3>
                <ul className="text-sm space-y-1 text-[#6B7280]">
                  <li>• 34% efficiency improvement</li>
                  <li>• 23% reduction in emissions</li>
                  <li>• 2,450+ kg waste managed</li>
                  <li>• 3 locations monitored</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#E3F2FD] rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-[#1976D2]" />
            </div>
            <h2 className="text-2xl font-semibold text-[#1F2937]">Team Members</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamMembers.map((member, index) => (
              <div key={index} className="p-6 bg-[#F6F8F7] rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-[#1F2937] mb-1">{member.name}</h3>
                <p className="text-sm text-[#2E7D32] font-medium mb-4">{member.role}</p>
                <div className="space-y-2">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#2E7D32] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {member.email}
                  </a>
                  <a
                    href={`https://${member.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#2E7D32] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {member.linkedin}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mentors & Guides */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#FFF3E0] rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-[#E65100]" />
            </div>
            <h2 className="text-2xl font-semibold text-[#1F2937]">Mentors & Guides</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mentors.map((mentor, index) => (
              <div key={index} className="p-6 bg-gradient-to-br from-[#E8F5E9] to-[#F1F8E9] rounded-lg border border-[#2E7D32]/20">
                <h3 className="text-lg font-semibold text-[#1F2937] mb-1">{mentor.name}</h3>
                <p className="text-sm text-[#2E7D32] font-medium mb-1">{mentor.role}</p>
                <p className="text-sm text-[#6B7280] mb-4">{mentor.organization}</p>
                <a
                  href={`mailto:${mentor.email}`}
                  className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#2E7D32] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {mentor.email}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Funding & Acknowledgment */}
        <div className="mt-8 p-6 bg-gradient-to-r from-[#E8F5E9] to-[#F1F8E9] rounded-xl border border-[#2E7D32]/20">
          <h3 className="font-semibold text-[#1F2937] mb-2">🏛️ Funding & Acknowledgment</h3>
          <p className="text-sm text-[#1F2937]">
            This project is funded by the Apte Foundation of Greater Mumbai under the Smart Cities Mission 
            initiative. We gratefully acknowledge the support of the Government of India's Department of Science 
            and Technology and the valuable guidance from VIT Mumbai.
          </p>
        </div>
      </div>
    </div>
  );
}