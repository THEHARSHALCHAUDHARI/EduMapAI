import { Link } from 'wouter';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-neutral-900 to-black text-white pt-16 pb-8 shadow-lg backdrop-blur-sm backdrop-filter">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <svg className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7V5a2 2 0 012-2h14a2 2 0 012 2v2M3 7v12a2 2 0 002 2h14a2 2 0 002-2V7m-2 0H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2z" />
              </svg>
              <span className="ml-2 text-xl font-bold font-poppins">EduMap AI</span>
            </div>
            <p className="text-neutral-400 mb-4">
              Personalized educational content powered by AI to help students achieve their full potential.
            </p>
            <div className="flex space-x-4">
              <a href="https://github.com/THEHARSHALCHAUDHARI" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white">
                <i className="ri-github-fill"></i>
              </a>
              <a href="https://www.instagram.com/theharshalchaudhari/?__pwa=1" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white">
                <i className="ri-instagram-fill"></i>
              </a>
              <a href="https://wa.me/9011247297" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white">
                <i className="ri-whatsapp-fill"></i>
              </a>
              <a href="#" className="text-neutral-400 hover:text-white">
                <i className="ri-linkedin-fill"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/"><a className="text-neutral-400 hover:text-white">Home</a></Link></li>
              <li><Link href="/browse"><a className="text-neutral-400 hover:text-white">Learn Now</a></Link></li>

              <li><Link href="/login"><a className="text-neutral-400 hover:text-white">Login</a></Link></li>
              <li><Link href="/register"><a className="text-neutral-400 hover:text-white">Sign Up</a></Link></li>
            </ul>
          </div>

          {/* Subjects */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Subjects</h3>
            <ul className="space-y-2">
              <li><Link href="/browse?subject=mathematics"><a className="text-neutral-400 hover:text-white">Mathematics</a></Link></li>
              <li><Link href="/browse?subject=physics"><a className="text-neutral-400 hover:text-white">Physics</a></Link></li>
              <li><Link href="/browse?subject=chemistry"><a className="text-neutral-400 hover:text-white">Chemistry</a></Link></li>
              <li><Link href="/browse?subject=biology"><a className="text-neutral-400 hover:text-white">Biology</a></Link></li>
              <li><Link href="/browse?subject=computer-science"><a className="text-neutral-400 hover:text-white">Computer Science</a></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="ri-mail-line text-neutral-400 mt-1 mr-2"></i>
                <span className="text-neutral-400">theharshalchaudhari@gmail.com</span>
              </li>
              <li className="flex items-start">
                <i className="ri-phone-line text-neutral-400 mt-1 mr-2"></i>
                <span className="text-neutral-400">+91 9011247297</span>
              </li>
              <li className="flex items-start">
                <i className="ri-github-line text-neutral-400 mt-1 mr-2"></i>
                <a href="https://github.com/THEHARSHALCHAUDHARI" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white">
                  github.com/THEHARSHALCHAUDHARI
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8">
          <div className="flex flex-col md:flex-row md:justify-between items-center">
            <p className="text-neutral-500 text-sm">
              &copy; {new Date().getFullYear()} EduMap AI. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-neutral-500 hover:text-white text-sm">Privacy Policy</a>
              <a href="#" className="text-neutral-500 hover:text-white text-sm">Terms of Service</a>
              <a href="#" className="text-neutral-500 hover:text-white text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
