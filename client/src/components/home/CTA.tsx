import { Link } from 'wouter';

const CTA = () => {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-primary rounded-2xl shadow-xl overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 md:p-12">
              <h2 className="text-3xl font-bold font-poppins text-white leading-tight">
                Ready to Transform Your Learning Experience?
              </h2>
              <p className="mt-4 text-white/80">
                Join thousands of students benefiting from personalized education powered by AI.
              </p>
              <div className="mt-8 space-y-4">
                <Link href="/register">
                  <a className="block text-center px-6 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-neutral-100 transition-colors">
                    Sign Up for Free
                  </a>
                </Link>
                <Link href="/browse">
                  <a className="block text-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors">
                    Explore Content Library
                  </a>
                </Link>
              </div>
              <p className="mt-6 text-sm text-white/70">
                No credit card required.
              </p>
              <p className="text-sm text-white/70">
                Get started in under 2 minutes.
              </p>
            </div>
            <div className="md:w-1/2 relative">
              <img 
                src="https://cms-article.forbesindia.com/media/images/2020/Sep/img_141583_onlineeducation.jpg" 
                alt="Students using EduMap AI" 
                className="absolute inset-0 w-full h-full object-cover&rounded-tl-2xl rounded-tr-2xl md:rounded-tr-none md:rounded-bl-2xl"
              />
              <div className="absolute inset-0 bg-primary-900/20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
