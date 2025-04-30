import { useState } from 'react';
import { Link } from 'wouter';

const ContentBrowser = () => {
  const [board, setBoard] = useState('');
  const [medium, setMedium] = useState('');
  const [standard, setStandard] = useState('');
  const [year, setYear] = useState('');
  const [subject, setSubject] = useState('');

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold font-poppins text-neutral-900">Browse Educational Content</h2>
          <p className="mt-4 text-lg text-neutral-700">
            Navigate through our extensive collection organized by educational hierarchy
          </p>
        </div>

        {/* Education Hierarchy Navigation */}
        <div className="mt-10 bg-white rounded-xl shadow-sm p-6 border border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Board Selector */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Board</label>
              <select 
                className="w-full rounded-lg border-neutral-300 shadow-sm focus:border-primary focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                value={board}
                onChange={(e) => setBoard(e.target.value)}
              >
                <option value="">Select Board</option>
                <option value="cbse">CBSE</option>
                <option value="icse">ICSE</option>
                <option value="state">State Board</option>
                <option value="international">International</option>
              </select>
            </div>

            {/* Medium Selector */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Medium</label>
              <select 
                className="w-full rounded-lg border-neutral-300 shadow-sm focus:border-primary focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                value={medium}
                onChange={(e) => setMedium(e.target.value)}
              >
                <option value="">Select Medium</option>
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
                <option value="regional">Regional</option>
              </select>
            </div>

            {/* Standard/Stream Selector */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Standard/Stream</label>
              <select 
                className="w-full rounded-lg border-neutral-300 shadow-sm focus:border-primary focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                value={standard}
                onChange={(e) => setStandard(e.target.value)}
              >
                <option value="">Select Standard</option>
                <option value="class1-5">Class 1-5</option>
                <option value="class6-8">Class 6-8</option>
                <option value="class9-10">Class 9-10</option>
                <option value="class11-12-science">Class 11-12 (Science)</option>
                <option value="class11-12-commerce">Class 11-12 (Commerce)</option>
                <option value="class11-12-arts">Class 11-12 (Arts)</option>
              </select>
            </div>

            {/* Year/Semester Selector */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Year/Semester</label>
              <select 
                className="w-full rounded-lg border-neutral-300 shadow-sm focus:border-primary focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="">Select Year</option>
                <option value="year1">Year 1</option>
                <option value="year2">Year 2</option>
                <option value="semester1">Semester 1</option>
                <option value="semester2">Semester 2</option>
              </select>
            </div>

            {/* Subject Selector */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Subject</label>
              <select 
                className="w-full rounded-lg border-neutral-300 shadow-sm focus:border-primary focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="">Select Subject</option>
                <option value="mathematics">Mathematics</option>
                <option value="science">Science</option>
                <option value="english">English</option>
                <option value="physics">Physics</option>
                <option value="chemistry">Chemistry</option>
                <option value="biology">Biology</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <Link href={`/browse?board=${board}&medium=${medium}&standard=${standard}&year=${year}&subject=${subject}`}>
                <a className="w-full py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-600 transition-colors text-center">
                  Find Content
                </a>
              </Link>
            </div>
          </div>
        </div>

        {/* Subject Cards - Popular Choices */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold font-poppins text-neutral-900 mb-6">Popular Subjects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Mathematics Card */}
            <Link href="/browse?subject=mathematics">
              <a className="group">
                <div className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all transform hover:-translate-y-1 p-6 border border-neutral-200">
                  <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                    <i className="ri-calculator-line text-2xl text-orange-500"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Mathematics</h4>
                  <p className="text-neutral-600 mb-4">Algebra, geometry, calculus and more with interactive examples.</p>
                  <div className="flex items-center text-sm text-primary font-medium">
                    Explore content
                    <i className="ri-arrow-right-line ml-2 transition-transform group-hover:translate-x-1"></i>
                  </div>
                </div>
              </a>
            </Link>

            {/* Physics Card */}
            <Link href="/browse?subject=physics">
              <a className="group">
                <div className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all transform hover:-translate-y-1 p-6 border border-neutral-200">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                    <i className="ri-atom-line text-2xl text-blue-500"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Physics</h4>
                  <p className="text-neutral-600 mb-4">Mechanics, thermodynamics, electricity with simulations and experiments.</p>
                  <div className="flex items-center text-sm text-primary font-medium">
                    Explore content
                    <i className="ri-arrow-right-line ml-2 transition-transform group-hover:translate-x-1"></i>
                  </div>
                </div>
              </a>
            </Link>

            {/* Chemistry Card */}
            <Link href="/browse?subject=chemistry">
              <a className="group">
                <div className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all transform hover:-translate-y-1 p-6 border border-neutral-200">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <i className="ri-flask-line text-2xl text-green-500"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Chemistry</h4>
                  <p className="text-neutral-600 mb-4">Organic, inorganic, physical chemistry with virtual labs and reactions.</p>
                  <div className="flex items-center text-sm text-primary font-medium">
                    Explore content
                    <i className="ri-arrow-right-line ml-2 transition-transform group-hover:translate-x-1"></i>
                  </div>
                </div>
              </a>
            </Link>

            {/* Biology Card */}
            <Link href="/browse?subject=biology">
              <a className="group">
                <div className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all transform hover:-translate-y-1 p-6 border border-neutral-200">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                    <i className="ri-microscope-line text-2xl text-purple-500"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Biology</h4>
                  <p className="text-neutral-600 mb-4">Human body, plants, ecology with detailed illustrations and models.</p>
                  <div className="flex items-center text-sm text-primary font-medium">
                    Explore content
                    <i className="ri-arrow-right-line ml-2 transition-transform group-hover:translate-x-1"></i>
                  </div>
                </div>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentBrowser;
