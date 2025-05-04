import { useState } from 'react';

const ContentTabs = [
  'Short Notes',
  'Diagrams',
  'Videos',
  'MCQs',
  'Past Papers',
  'Formula Sheets'
];

const ContentData: Record<number, { title: string; content: JSX.Element }> = {

  0: {
    title: "Newton's First Law of Motion - Notes",
    content: (
      <>
        <h3>Newton's First Law of Motion</h3>
        <p>
          Newton's First Law, also known as the Law of Inertia, states that an object at rest will stay at rest, and an object in motion will stay in motion with the same speed and direction, unless acted upon by an unbalanced force.
        </p>
        <ul>
          <li>Objects resist changes in motion — this is inertia.</li>
          <li>More mass = more inertia.</li>
          <li>No net force → object stays in same state.</li>
        </ul>
      </>
    )
  },
  1: {
    title: "Newton's First Law of Motion - Diagram",
    content: (
      <>
        <h3>Inertia Diagram</h3>
        <img
          src="https://media.geeksforgeeks.org/wp-content/uploads/20230615184843/Law-of-Inertia-min.png"
          alt="Newton's First Law Diagram"
          className="h-[22rem] rounded-lg shadow-lg"
        />
        <p className="mt-4">This diagram illustrates a body moving in uniform motion with zero net external force.</p>
      </>
    )
  },
  2: {
    title: "Newton's First Law of Motion - Video",
    content: (
      <>
        <h3>Explainer Video</h3>
        <div className="aspect-w-16 aspect-h-99">
          <iframe
            className="w-[52rem] h-[25rem] rounded-lg"
            src="https://www.youtube.com/embed/kKKM8Y-u7ds"
            title="Newton's First Law Video"
            allowFullScreen
          ></iframe>
        </div>
      </>
    )
  },
  3: {
    title: "Newton's First Law of Motion - MCQs",
    content: (
      <>
        <h3>Practice MCQs</h3>
        <ul className="list-disc list-inside space-y-2">
          <li>Which law is also known as the Law of Inertia?</li>
          <li>If net force is zero, what is acceleration?</li>
          <li>Why do seat belts help in sudden braking?</li>
        </ul>
      </>
    )
  },
  4: {
    title: "Newton's First Law of Motion - Past Papers",
    content: (
      <>
        <h3>Previous Exam Questions</h3>
        <ul className="space-y-2">
          <li>2021: Define inertia and give 2 real-life examples.</li>
          <li>2022: State and explain Newton’s 1st law.</li>
          <li>2023: Explain how mass relates to inertia.</li>
        </ul>
      </>
    )
  },
  5: {
    title: "Newton's First Law of Motion - Formula Sheet",
    content: (
      <>
        <h3>Formula & Key Points</h3>
        <div className="bg-neutral-100 p-4 rounded-lg text-center font-semibold">
          ∑F = 0 → a = 0 → v = constant
        </div>
        <p className="mt-2">Use this when analyzing bodies in uniform motion or at rest.</p>
      </>
    )
  }
};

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

        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
          {/* Tabs */}
          <div className="border-b border-neutral-200">
            <div className="flex overflow-x-auto scrollbar-hide">
              {ContentTabs.map((tab, index) => (
                <button
                  key={index}
                  className={`px-6 py-4 border-b-2 whitespace-nowrap ${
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

          {/* Main Content Area */}
          <div className="p-6">
            <div className="flex flex-col md:flex-row">
              {/* Side Nav */}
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

              {/* Dynamic Content Area */}
              <div className="md:w-3/4 md:pl-6 md:border-l border-neutral-200">
                <div className="h-[500px] overflow-y-auto prose max-w-none">
                  <h3>{ContentData[activeTab].title}</h3>
                  {ContentData[activeTab].content}
                </div>

                {/* Footer Buttons */}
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
