
// components/Footer.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiPhone, 
  FiMail, 
  FiMapPin, 
  FiFacebook, 
  FiTwitter, 
  FiLinkedin,
  FiYoutube,
  FiHeart,
  FiBell,
} from 'react-icons/fi';
import exxonLogoWhite from '../assets/exxonmobil-logo-white.jpg';
import LiveChat from '../Pages/FAQuestions/Livechat';


const Footer = () => {
  const userData = JSON.parse(localStorage.getItem('userData'));

  return (
    <>
      {/* Main Footer - Desktop & Tablet */}
      <footer className="bg-navy text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1: Brand & Welcome */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img src={exxonLogoWhite} alt="ExxonMobil Nigeria" className="h-14 w-14 rounded-full bg-white object-cover shadow-md ring-2 ring-white/30" />
              <div>
                <h3 className="font-bold text-xl">Retirees Portal</h3>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your lifelong partner in retirement. Access your pension, health benefits, community updates, and support — all in one secure place.
            </p>
            <p className="text-sm text-gray-400">
              Serving generations of dedicated ExxonMobil Nigeria retirees since 2020.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li><NavLink to="/" className="hover:text-brand transition">Home</NavLink></li>
              <li><NavLink to="/benefits" className="hover:text-brand transition">My Benefits</NavLink></li>
              <li><NavLink to="/resources" className="hover:text-brand transition">Resources & Forms</NavLink></li>
              <li><NavLink to="/newsevents" className="hover:text-brand transition">News & Events</NavLink></li>
              <li><NavLink to="/support" className="hover:text-brand transition">Support Center</NavLink></li>
              <li><NavLink to="/faqs" className="hover:text-brand transition">FAQs</NavLink></li>                    
            </ul>
          </div>

          {/* Column 3: Contact & Support */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand">Contact Us</h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-start gap-3">
                <FiMapPin className="text-brand mt-1" />
                <div>
                  <p className="font-medium">Lagos Office</p>
                  <p className="text-sm">No. 26 Acacia Drive, Osborne Foreshore Estate Phase 2, Ikoyi, Lagos, Nigeria.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-brand" />
                <p>+234 6 941 2463 | +234 803 123 4567 (Retirees Hotline)</p>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="text-brand" />
                <p>emranannuitants@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter & Social */}
          { userData ?
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand">Stay Connected</h4>
            <p className="text-gray-300 mb-4">
              Get monthly updates on pension payments, health tips, and retiree events.
            </p>
            <form className="w-full max-w-xs mx-auto sm:mx-0 flex flex-col sm:flex-row gap-2 mb-8">
              <input 
                type="email" 
                placeholder="Email" 
                className="w-[60%] px-4 py-2 text-sm rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-brand transition"
              />
              <button className="w-[35%] px-3 py-1 bg-brand hover:bg-brand-dark text-white text-sm font-medium rounded-lg shadow-sm hover:shadow transition-all duration-200 whitespace-nowrap">
                Subscribe
              </button>
            </form>

            <div className="flex gap-4 text-2xl">
              <p className="hover:text-brand transition"><FiFacebook /></p>
              <p className="hover:text-brand transition"><FiTwitter /></p>
              <p className="hover:text-brand transition"><FiLinkedin /></p>
              <p className="hover:text-brand transition"><FiYoutube /></p>
            </div>
          </div>
          :
          null
          }
        
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-white/80">
            <div className="items-center">
              <p>
                © {new Date().getFullYear()} ExxonMobil Retirees Association of Nigeria. All rights reserved.
              </p>
              <p>
                Made by{' '}
                <a
                  href="https://www.campusify.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold hover:text-brand underline underline-offset-2 decoration-white/40 hover:decoration-brand transition"
                >
                  Campusify
                </a>
              </p>
            </div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <NavLink to="/privacy" className="hover:text-white transition">Privacy Policy</NavLink>
              <NavLink to="/terms" className="hover:text-white transition">Terms of Use</NavLink>
              <NavLink to="/accessibility" className="hover:text-white transition">Accessibility</NavLink>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (Fixed) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-navy border-t border-gray-700 z-40">
        <div className="flex justify-around items-center py-3">
          <NavLink to="/" className="flex flex-col items-center text-white">
            <FiMapPin className="text-xl" />
            <span className="text-xs mt-1">Home</span>
          </NavLink>
          <NavLink to="/benefits" className="flex flex-col items-center text-white">
            <FiHeart className="text-xl" />
            <span className="text-xs mt-1">Benefits</span>
          </NavLink>
          <NavLink to="/newsevents" className="flex flex-col items-center text-white">
            <FiBell className="text-xl" />
            <span className="text-xs mt-1">News</span>
          </NavLink>
          <NavLink to="/support" className="flex flex-col items-center text-white">
            <FiPhone className="text-xl" />
            <span className="text-xs mt-1">Support</span>
          </NavLink>
        </div>
      </div>

      {/* Live Chat Widget Setup */}
      <LiveChat />
    </>
  );
};

export default Footer;
