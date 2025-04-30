import { Link } from 'wouter';

const DashboardDemo = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 md:pr-12">
            <h2 className="text-3xl font-bold font-poppins text-neutral-900 leading-tight">
              AI-Powered Learning Dashboard
            </h2>
            <p className="mt-4 text-lg text-neutral-700 max-w-lg">
              Unlock the full potential of your education with our AI-driven ERP system that adapts to your learning style and needs.
            </p>
            
            <div className="mt-8 space-y-6">
              {/* Feature Item 1 */}
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary">
                    <i className="ri-brain-line text-xl"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-neutral-900">Learning Pattern Recognition</h3>
                  <p className="mt-1 text-neutral-600">Our AI analyzes what you skip, where you pause, and what topics you review repeatedly.</p>
                </div>
              </div>
              
              {/* Feature Item 2 */}
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary">
                    <i className="ri-search-eye-line text-xl"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-neutral-900">Syllabus Gap Finder</h3>
                  <p className="mt-1 text-neutral-600">Identifies incomplete topics and prioritizes them based on importance for upcoming exams.</p>
                </div>
              </div>
              
              {/* Feature Item 3 */}
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-100 text-primary">
                    <i className="ri-calendar-check-line text-xl"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-neutral-900">Smart Exam Planner</h3>
                  <p className="mt-1 text-neutral-600">Creates personalized study schedules based on exam dates and your weak areas.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <Link href="/register">
                <a className="px-6 py-3 text-base font-medium text-white bg-primary rounded-lg hover:bg-primary-600 transition-colors shadow-sm inline-flex items-center">
                  Try Dashboard Demo
                  <i className="ri-arrow-right-line ml-2"></i>
                </a>
              </Link>
            </div>
          </div>
          
          <div className="md:w-1/2 mt-12 md:mt-0">
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-neutral-200">
              <img 
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                alt="EduMap AI Dashboard" 
                className="rounded-t-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-neutral-900">Your Progress Overview</h4>
                    <span className="text-sm text-primary font-medium">View Details</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Physics: Mechanics</span>
                        <span>75%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Chemistry: Organic</span>
                        <span>40%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '40%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Mathematics: Calculus</span>
                        <span>90%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '90%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardDemo;
