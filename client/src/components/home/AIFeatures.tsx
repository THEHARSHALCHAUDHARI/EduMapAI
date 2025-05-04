import { Link } from 'wouter';

const AIFeatures = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-primary to-indigo-600 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-1 rounded-full text-sm font-medium mb-4">AI-POWERED LEARNING</span>
          <h2 className="text-3xl font-bold font-poppins leading-tight">Experience the Power of Personalized Education</h2>
          <p className="mt-4 text-lg text-white/80">
            Our AI engine continually learns from your interactions to deliver the most effective educational experience
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
              <i className="ri-line-chart-line text-2xl text-white"></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">Smart Content Feed</h3>
            <p className="text-white/80">
              Receive a daily personalized feed of 3-5 topics you should revise, based on your learning patterns and upcoming exams.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
              <i className="ri-calendar-todo-line text-2xl text-white"></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">Exam Planner</h3>
            <p className="text-white/80">
              Get an optimized preparation calendar that adapts based on your test dates and identifies areas where you need more practice.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
              <i className="ri-bar-chart-grouped-line text-2xl text-white"></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">Auto Progress Tracker</h3>
            <p className="text-white/80">
              Watch your syllabus completion percentage update automatically as you interact with content and complete practice tests.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link href="/register">
            <a className="px-8 py-4 bg-black text-white font-semibold rounded-lg hover:bg-neutral-100 hover:text-black transition-colors inline-flex items-center">
              Unlock AI Features
              <i className="ri-arrow-right-line ml-2"></i>
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AIFeatures;
