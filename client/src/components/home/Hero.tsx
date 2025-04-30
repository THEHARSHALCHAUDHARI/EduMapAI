import { Link } from 'wouter';

const Hero = () => {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 md:pr-12">
            <h1 className="text-4xl md:text-5xl font-bold font-poppins text-neutral-900 leading-tight">
              Your Education,<br />
              <span className="text-primary">Mapped & Personalized</span>
            </h1>
            <p className="mt-4 text-lg text-neutral-700 max-w-lg">
              Educational content tailored to your needs with AI-powered learning recommendations and personalized study plans.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <Link href="/browse">
                <a className="px-6 py-3 text-base font-medium text-white bg-primary rounded-lg hover:bg-primary-600 transition-colors shadow-sm">
                  Start Learning Now
                </a>
              </Link>
              <Link href="/login">
                <a className="px-6 py-3 text-base font-medium text-primary bg-white border border-primary rounded-lg hover:bg-primary-50 transition-colors">
                  Login for AI-Powered Learning
                </a>
              </Link>
            </div>
            <div className="mt-8 flex items-center text-sm text-neutral-600">
              <span className="flex items-center">
                <i className="ri-user-star-line text-lg text-primary mr-1"></i>
                Join 50K+ students
              </span>
              <span className="mx-4">•</span>
              <span className="flex items-center">
                <i className="ri-book-open-line text-lg text-primary mr-1"></i>
                1000+ resources
              </span>
              <span className="mx-4">•</span>
              <span className="flex items-center">
                <i className="ri-award-line text-lg text-primary mr-1"></i>
                Top rated
              </span>
            </div>
          </div>
          <div className="md:w-1/2 mt-12 md:mt-0">
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-lg transform rotate-6 scale-105 opacity-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                alt="Students learning using EduMap AI" 
                className="relative z-10 rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
