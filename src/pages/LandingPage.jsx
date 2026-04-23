import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Users, 
  BarChart2, 
  ShieldCheck, 
  CheckCircle2,
  GraduationCap
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-3xl card-shadow border border-gray-100 flex flex-col items-center text-center"
  >
    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-primary-light mb-6">
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-bold font-poppins mb-3">{title}</h3>
    <p className="text-gray-500 leading-relaxed">{description}</p>
  </motion.div>
);

const LandingPage = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-50 blur-[150px] opacity-70"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-50 blur-[120px] opacity-70"></div>

        <div className="container mx-auto px-6 relative z-10">
          <nav className="flex justify-between items-center mb-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white">
                <GraduationCap size={24} />
              </div>
              <span className="text-2xl font-bold font-poppins text-gray-900">SLOMS</span>
            </div>
            <Link 
              to="/login" 
              className="bg-gray-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all flex items-center gap-2"
            >
              Sign In <ArrowRight size={18} />
            </Link>
          </nav>

          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block bg-blue-50 text-primary-light px-4 py-2 rounded-full text-sm font-bold tracking-wide uppercase mb-6">
                Redefining Educational Analytics
              </span>
              <h1 className="text-5xl md:text-7xl font-bold font-poppins text-gray-900 mb-8 leading-[1.1]">
                Empower Every <span className="text-transparent bg-clip-text gradient-bg">Student Outcome</span> with Data
              </h1>
              <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
                A professional management system designed to track student performance, analyze learning outcomes, and drive educational success through beautiful visualizations.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link 
                  to="/login" 
                  className="gradient-bg text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Get Started Free
                </Link>
                <button className="bg-white text-gray-700 border border-gray-200 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all">
                  Watch Demo
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Comprehensive Management Tools</h2>
            <p className="text-gray-500">Everything you need to monitor student progress in one place</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Users} 
              title="Student Management" 
              description="Easily enroll, group, and track individual students with a centralized database system."
            />
            <FeatureCard 
              icon={BarChart2} 
              title="Dynamic Analytics" 
              description="Visualize performance trends across subjects with interactive charts and real-time data."
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Role-Based Access" 
              description="Secure permissions for administrators and students to ensure data privacy and integrity."
            />
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <div className="flex flex-wrap justify-center gap-12 items-center opacity-40 grayscale">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" className="h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-6" />
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-gray-100">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© 2024 SLOMS. All rights reserved.</p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-primary-light">Privacy Policy</a>
            <a href="#" className="hover:text-primary-light">Terms of Service</a>
            <a href="#" className="hover:text-primary-light">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
