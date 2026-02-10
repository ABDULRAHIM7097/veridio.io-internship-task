import { Briefcase, Users, TrendingUp, CheckCircle, ArrowRight, Sparkles, LucideBriefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';


export const Landing = () => {
  const { navigateTo } = useApp();

  return (
    <div className="min-h-screen bg-violet-50">
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#A78BFA] to-[#818CF8] rounded-lg flex items-center justify-center shadow-sm">
  <span className="text-white text-2xl font-extrabold tracking-tighter">V</span>
</div>
              <span className="text-2xl font-bold bg-[#A068F1] bg-clip-text text-transparent">
  VERIDIA.IO
</span>

            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigateTo('login')}
               className="bg-violet-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Sign In
              </button>
              <button
                onClick={() => navigateTo('register')}
                className="bg-violet-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-white"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              
              Streamlined Hiring Process
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                Veridia.IO
              </span>
              <br />
              Hiring Platform
            </h1>

            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Join our team and be part of something extraordinary. Experience a modern,
              professional hiring process designed for excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigateTo('register')}
                className="bg-violet-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
              >
                Apply Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button
                onClick={() => navigateTo('login')}
                className="bg-violet-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-all shadow-md hover:shadow-lg"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Veridia?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience a hiring process that values your time and potential
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <LucideBriefcase className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Application</h3>
              <p className="text-gray-600 leading-relaxed">
                Submit your application in minutes with our streamlined form. Track your progress every step of the way.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl border border-cyan-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center mb-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Real-Time Updates</h3>
              <p className="text-gray-600 leading-relaxed">
                Get instant notifications about your application status. Stay informed throughout the entire process.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Career Growth</h3>
              <p className="text-gray-600 leading-relaxed">
                Join a company that invests in your development. Unlock opportunities for professional advancement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Application Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple steps to join our team
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Create Account', desc: 'Sign up with your email' },
              { step: '02', title: 'Complete Application', desc: 'Fill out your details' },
              { step: '03', title: 'Track Status', desc: 'Monitor your progress' },
              { step: '04', title: 'Get Hired', desc: 'Join the team' },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                  <div className="text-4xl font-bold text-blue-100 mb-3">{item.step}</div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-blue-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-blue-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-violet-600 to-violet-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join hundreds of talented professionals who trust Veridia.io
          </p>
          <button
            onClick={() => navigateTo('register')}
            className="bg-white text-violet-600 px-8 py-4 rounded-lg font-semibold hover:bg-pink-50 transition-all shadow-xl hover:shadow-2xl inline-flex items-center gap-2 group"
          >
            Apply Today
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
             <div className="w-10 h-10 bg-gradient-to-br from-[#A78BFA] to-[#818CF8] rounded-lg flex items-center justify-center shadow-sm">
  <span className="text-white text-2xl font-extrabold tracking-tighter">V</span>
</div>
             <span className="text-2xl font-bold bg-[#A068F1] bg-clip-text text-transparent">
  VERIDIA.IO
</span>

            </div>
            <p className="text-gray-400 text-sm">
              © 2026 Veridia.io All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
