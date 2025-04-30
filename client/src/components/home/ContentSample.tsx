import { useState } from 'react';

const ContentTabs = [
  'Short Notes',
  'Diagrams',
  'Videos',
  'MCQs',
  'Past Papers',
  'Formula Sheets'
];

const ContentSample = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold font-poppins text-neutral-900">Explore Content Types</h2>
          <p className="mt-4 text-lg text-neutral-700">
            Comprehensive learning materials designed to support every aspect of your education
          </p>
        </div>

        {/* Content Type Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
          <div className="border-b border-neutral-200">
            <div className="flex overflow-x-auto scrollbar-hide">
              {ContentTabs.map((tab, index) => (
                <button
                  key={index}
                  className={`px-6 py-4 border-b-2 ${
                    activeTab === index 
                      ? 'border-primary text-primary font-medium' 
                      : 'border-transparent text-neutral-600 hover:text-neutral-900'
                  }`}
                  onClick={() => setActiveTab(index)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Content Display Area */}
          <div className="p-6">
            <div className="flex flex-col md:flex-row">
              {/* Content Navigation */}
              <div className="md:w-1/4 md:pr-6 mb-6 md:mb-0">
                <h3 className="font-medium text-lg text-neutral-900 mb-4">Physics: Laws of Motion</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="flex items-center py-2 px-3 bg-primary-50 text-primary-600 rounded-lg font-medium">
                      <i className="ri-file-text-line mr-2"></i>
                      Newton's First Law
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center py-2 px-3 text-neutral-700 hover:bg-neutral-100 rounded-lg">
                      <i className="ri-file-text-line mr-2"></i>
                      Newton's Second Law
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center py-2 px-3 text-neutral-700 hover:bg-neutral-100 rounded-lg">
                      <i className="ri-file-text-line mr-2"></i>
                      Newton's Third Law
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center py-2 px-3 text-neutral-700 hover:bg-neutral-100 rounded-lg">
                      <i className="ri-file-text-line mr-2"></i>
                      Conservation of Momentum
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center py-2 px-3 text-neutral-700 hover:bg-neutral-100 rounded-lg">
                      <i className="ri-file-text-line mr-2"></i>
                      Friction and Types
                    </a>
                  </li>
                </ul>
              </div>

              {/* Content Display */}
              <div className="md:w-3/4 md:pl-6 md:border-l border-neutral-200">
                <div className="prose max-w-none">
                  <h3>Newton's First Law of Motion</h3>
                  <p>
                    Newton's First Law, also known as the Law of Inertia, states that an object at rest will stay at rest, and an object in motion will stay in motion with the same speed and direction, unless acted upon by an unbalanced force.
                  </p>

                  <h4>Key Points</h4>
                  <ul>
                    <li>Objects naturally resist changes in their state of motion.</li>
                    <li>The property of resistance to changes in motion is called inertia.</li>
                    <li>The mass of an object is a measure of its inertia.</li>
                    <li>In the absence of external forces, objects maintain their velocity.</li>
                  </ul>

                  <h4>Mathematical Representation</h4>
                  <p>
                    When the net force (∑F) on an object is zero, the object's velocity remains constant:
                  </p>
                  <div className="bg-neutral-100 p-3 rounded-lg text-center font-medium">
                    ∑F = 0 → v = constant (or a = 0)
                  </div>

                  <h4>Real-Life Examples</h4>
                  <ul>
                    <li>A passenger moving forward when a bus stops suddenly</li>
                    <li>Objects sliding off a table cloth when it's quickly pulled away</li>
                    <li>The motion of a hockey puck on ice</li>
                  </ul>

                  <div className="mt-6 bg-primary-50 p-4 rounded-lg">
                    <h4 className="text-primary-700 mb-2">Pro Tip</h4>
                    <p className="text-neutral-700 text-sm">
                      Remember that Newton's First Law explains why seat belts are necessary in vehicles. When a car suddenly stops, your body wants to continue moving forward due to inertia.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex justify-between items-center pt-4 border-t border-neutral-200">
                  <button className="text-neutral-600 hover:text-primary flex items-center">
                    <i className="ri-arrow-left-line mr-1"></i>
                    Previous
                  </button>
                  <div className="flex space-x-2">
                    <button className="p-2 text-primary hover:bg-primary-50 rounded-full">
                      <i className="ri-bookmark-line"></i>
                    </button>
                    <button className="p-2 text-primary hover:bg-primary-50 rounded-full">
                      <i className="ri-download-line"></i>
                    </button>
                    <button className="p-2 text-primary hover:bg-primary-50 rounded-full">
                      <i className="ri-share-line"></i>
                    </button>
                  </div>
                  <button className="text-neutral-600 hover:text-primary flex items-center">
                    Next
                    <i className="ri-arrow-right-line ml-1"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSample;
