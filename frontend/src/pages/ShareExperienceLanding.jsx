import { Link, useNavigate } from 'react-router-dom'
import MainLayout from '../components/MainLayout'
import { ArrowRight, Heart, Users, Zap, Award } from 'lucide-react'

function ShareExperienceLanding() {
  const navigate = useNavigate()

  const benefits = [
    {
      icon: Heart,
      title: 'Help Your Peers',
      description: 'Your experience can help hundreds of students prepare better for their placements.'
    },
    {
      icon: Users,
      title: 'Build Community',
      description: 'Connect with other students and create a network of placement preparation resources.'
    },
    {
      icon: Zap,
      title: 'Easy to Share',
      description: 'Simple, multi-step process to document your entire placement journey comprehensively.'
    },
    {
      icon: Award,
      title: 'Get Recognized',
      description: 'Earn badges and recognition as a trusted community contributor on PlaceHub.'
    },
  ]

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#472183] mb-4">Share Your Placement Journey</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Help thousands of students ace their interviews by sharing your placement experience. Document every round, company details, and valuable insights.
          </p>
          <Link
            to="/share-experience/metadata"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-[#82C3EC] text-white font-bold text-lg hover:bg-[#6fb5de] transition-all"
          >
            Start Sharing <ArrowRight size={24} />
          </Link>
        </section>

        {/* Why Share Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-[#472183] text-center mb-12">Why Share Your Experience?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl hover:-translate-y-2 transition-all"
                >
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#472183] to-[#4B56D2] flex items-center justify-center mx-auto mb-6">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#472183] mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* What We Collect Section */}
        <section className="bg-gradient-to-r from-[#472183] to-[#4B56D2] rounded-2xl p-12 mb-16 text-white">
          <h2 className="text-4xl font-bold mb-12 text-center">What We'll Collect</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Phase 1: Company Details</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Company name & role</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Your batch & package</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Interview difficulty rating</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Placement outcome</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Phase 2: Round Details</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Online assessments</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Technical interviews</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>HR discussions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Group discussions</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Phase 3: Materials</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Important resources</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Question patterns</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Helpful documents</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#82C3EC] mt-1">✓</span>
                  <span>Tips & insights</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-[#472183] text-center mb-12">The Experience Sharing Process</h2>
          <div className="space-y-8">
            {/* Step 1 */}
            <div className="flex gap-8 items-start">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#472183] text-white flex items-center justify-center font-bold text-2xl">
                  1
                </div>
                <div className="w-1 h-24 bg-[#472183] my-4"></div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-8 flex-1">
                <h3 className="text-2xl font-bold text-[#472183] mb-3">Company & Basic Details</h3>
                <p className="text-gray-600">
                  Start by telling us about the company, role you applied for, your batch, and other basic metadata. This helps us organize experiences effectively.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-8 items-start">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#472183] text-white flex items-center justify-center font-bold text-2xl">
                  2
                </div>
                <div className="w-1 h-24 bg-[#472183] my-4"></div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-8 flex-1">
                <h3 className="text-2xl font-bold text-[#472183] mb-3">Round-by-Round Details</h3>
                <p className="text-gray-600">
                  Document each round: technical interviews, online assessments, HR rounds, group discussions. Add difficulty levels, questions asked, and tips.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-8 items-start">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#472183] text-white flex items-center justify-center font-bold text-2xl">
                  3
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-8 flex-1">
                <h3 className="text-2xl font-bold text-[#472183] mb-3">Materials & Resources</h3>
                <p className="text-gray-600">
                  Upload helpful documents, links, code snippets, or any resources that helped you. This becomes invaluable for future candidates.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#F1F6F5] rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold text-[#472183] mb-4">Ready to Help Others?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Share your placement experience and become a valued member of the PlaceHub community. Your insights could help the next generation of students.
          </p>
          <Link
            to="/share-experience/metadata"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-[#472183] text-white font-bold text-lg hover:bg-[#4B56D2] transition-all"
          >
            Begin Sharing Now <ArrowRight size={24} />
          </Link>
        </section>
      </div>
    </MainLayout>
  )
}

export default ShareExperienceLanding
