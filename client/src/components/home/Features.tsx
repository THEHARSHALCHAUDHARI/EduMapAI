import { Link } from 'wouter';

const Features = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold font-poppins text-neutral-900">Two Powerful Learning Modes</h2>
          <p className="mt-4 text-lg text-neutral-700">
            Choose how you want to learn - browse freely or unlock AI-powered personalization
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {/* Guest Mode Card */}
          <div className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow p-8 border border-neutral-200">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <i className="ri-global-line text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold font-poppins text-neutral-900">Guest Mode</h3>
            </div>
            <p className="text-neutral-700 mb-6">
              Access our extensive educational content library without signing up. Perfect for quick study sessions and exploring topics.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <i className="ri-check-line text-success mt-1 mr-2"></i>
                <span>Browse syllabus-wise notes, videos, MCQs</span>
              </li>
              <li className="flex items-start">
                <i className="ri-check-line text-success mt-1 mr-2"></i>
                <span>Access past year questions and solutions</span>
              </li>
              <li className="flex items-start">
                <i className="ri-check-line text-success mt-1 mr-2"></i>
                <span>Explore subject-wise content organization</span>
              </li>
              <li className="flex items-start">
                <i className="ri-check-line text-success mt-1 mr-2"></i>
                <span>No login required</span>
              </li>
            </ul>
            <Link href="/browse">
              <a className="block w-full py-3 text-center font-medium text-primary border border-primary rounded-lg hover:bg-primary-50 transition-colors">
                Start Browsing
              </a>
            </Link>
          </div>

          {/* ERP Mode Card */}
          <div className="bg-primary rounded-xl shadow-card hover:shadow-card-hover transition-shadow p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mr-4">
                <i className="ri-robot-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold font-poppins text-white">AI-Powered ERP Mode</h3>
            </div>
            <p className="text-white/90 mb-6">
              Unlock personalized learning experiences with our AI-driven insights and custom study plans tailored just for you.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start text-white/90">
                <i className="ri-check-line text-white mt-1 mr-2"></i>
                <span>Personalized dashboard and learning path</span>
              </li>
              <li className="flex items-start text-white/90">
                <i className="ri-check-line text-white mt-1 mr-2"></i>
                <span>AI-powered content recommendations</span>
              </li>
              <li className="flex items-start text-white/90">
                <i className="ri-check-line text-white mt-1 mr-2"></i>
                <span>Smart study planner and reminders</span>
              </li>
              <li className="flex items-start text-white/90">
                <i className="ri-check-line text-white mt-1 mr-2"></i>
                <span>Progress tracking and performance analytics</span>
              </li>
            </ul>
            <Link href="/register">
              <a className="block w-full py-3 text-center font-medium text-primary bg-white rounded-lg hover:bg-neutral-100 transition-colors">
                Sign Up for Full Access
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
