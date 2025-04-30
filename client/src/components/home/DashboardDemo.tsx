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
            <div className="bg-white rounded-xl overflow-hidden shadow-2xl border border-neutral-200">
              {/* Dashboard Header */}
              <div className="bg-gradient-to-r from-primary to-primary-600 p-5 text-white">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold">Student Dashboard</h3>
                  <div className="flex items-center gap-3">
                    <button className="bg-white/20 p-2 rounded-full">
                      <i className="ri-notification-3-line"></i>
                    </button>
                    <button className="bg-white/20 p-2 rounded-full">
                      <i className="ri-settings-3-line"></i>
                    </button>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-white/90 flex items-center justify-center text-primary font-bold">
                        S
                      </div>
                      <span className="hidden sm:inline">Student</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Dashboard Content */}
              <div className="p-5">
                {/* Stats Overview */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg shadow-sm border border-blue-100 flex flex-col">
                    <span className="text-blue-600 text-sm font-medium">Completion</span>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xl font-bold text-neutral-800">68%</span>
                      <div className="text-green-500 flex items-center text-sm">
                        <i className="ri-arrow-up-line mr-1"></i>
                        <span>12%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg shadow-sm border border-green-100 flex flex-col">
                    <span className="text-green-600 text-sm font-medium">Topics Mastered</span>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xl font-bold text-neutral-800">24</span>
                      <div className="text-green-500 flex items-center text-sm">
                        <i className="ri-arrow-up-line mr-1"></i>
                        <span>3</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg shadow-sm border border-purple-100 flex flex-col">
                    <span className="text-purple-600 text-sm font-medium">Study Hours</span>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xl font-bold text-neutral-800">42h</span>
                      <div className="text-green-500 flex items-center text-sm">
                        <i className="ri-arrow-up-line mr-1"></i>
                        <span>8h</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-amber-50 p-4 rounded-lg shadow-sm border border-amber-100 flex flex-col">
                    <span className="text-amber-600 text-sm font-medium">Practice Tests</span>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xl font-bold text-neutral-800">12</span>
                      <div className="text-green-500 flex items-center text-sm">
                        <i className="ri-arrow-up-line mr-1"></i>
                        <span>2</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Progress Bars */}
                <div className="bg-white p-5 rounded-lg shadow-sm border border-neutral-200 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-neutral-900">Current Progress</h4>
                    <div className="flex items-center text-primary text-sm cursor-pointer hover:underline">
                      <span>View All</span>
                      <i className="ri-arrow-right-s-line ml-1"></i>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="animate-pulse">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Physics: Mechanics</span>
                        <span>75%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2.5">
                        <div className="bg-blue-600 h-2.5 rounded-full animate-[progress_1.5s_ease-in-out]" style={{ width: '75%' }}></div>
                      </div>
                    </div>
                    
                    <div className="animate-pulse delay-75">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Chemistry: Organic</span>
                        <span>40%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2.5">
                        <div className="bg-green-600 h-2.5 rounded-full animate-[progress_1.5s_ease-in-out]" style={{ width: '40%' }}></div>
                      </div>
                    </div>
                    
                    <div className="animate-pulse delay-150">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Mathematics: Calculus</span>
                        <span>90%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2.5">
                        <div className="bg-purple-600 h-2.5 rounded-full animate-[progress_1.5s_ease-in-out]" style={{ width: '90%' }}></div>
                      </div>
                    </div>
                    
                    <div className="animate-pulse delay-200">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Biology: Cell Structure</span>
                        <span>65%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2.5">
                        <div className="bg-amber-600 h-2.5 rounded-full animate-[progress_1.5s_ease-in-out]" style={{ width: '65%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Upcoming Exams */}
                <div className="bg-white p-5 rounded-lg shadow-sm border border-neutral-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-neutral-900">Upcoming Exams</h4>
                    <div className="flex items-center text-primary text-sm cursor-pointer hover:underline">
                      <span>View Calendar</span>
                      <i className="ri-calendar-line ml-1"></i>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center p-3 bg-red-50 rounded-lg border border-red-100">
                      <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 mr-4">
                        <i className="ri-alarm-warning-line text-2xl"></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="font-medium">Physics Final</h5>
                          <span className="text-red-600 text-sm font-medium">Tomorrow</span>
                        </div>
                        <p className="text-sm text-neutral-600 mt-1">Mechanics, Waves, Optics</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                      <div className="flex-shrink-0 w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-600 mr-4">
                        <i className="ri-book-open-line text-2xl"></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="font-medium">Mathematics Mid-term</h5>
                          <span className="text-neutral-600 text-sm font-medium">In 5 days</span>
                        </div>
                        <p className="text-sm text-neutral-600 mt-1">Calculus, Probability</p>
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
