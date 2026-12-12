// components/Header.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import exxonLogo from '../assets/exxonmobil-logo-white.jpg'; // White logo on transparent
import axios from "axios";

const NAV_ITEMS = [
  ['/', 'Home'],
  ['/benefits', 'Benefits'],
  ['/resources', 'Resources'],
  ['/support', 'Support'],
  ['/faqs', 'FAQS'],
];

const Header = ({ isOpen, notifications = [] }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // === API CALLS — RUN ONCE ON MOUNT ===
  useEffect(() => {
    const fetchusers = async () => {
      try {
        const res = await axios.get('https://emran-backend.onrender.com/mobilcreateadmin/getusers');
        localStorage.setItem('allusers', JSON.stringify(res.data.users || []));
      } catch (err) {
        console.error('Failed to load users:', err);
      }
    };
    
    const fetchofficials = async () => {
      try {
        const res = await axios.get('https://emran-backend.onrender.com/mobilcreateuser/getofficials');
        localStorage.setItem('allofficials', JSON.stringify(res.data.officials || []));
      } catch (err) {
        console.error('Failed to load officials:', err);
      }
    };
    
    fetchusers();
    fetchofficials();
  }, []); // Empty array = once on mount

  // Check login status
  const userData = JSON.parse(localStorage.getItem('userData'));
  const isLoggedIn = !!userData;
  const firstName = userData?.fullname?.split(' ')[0] || 'Member';
  const avatarUrl = userData?.image?.[0] || null;
  const avatarInitial = userData?.fullname?.charAt(0)?.toUpperCase() || 'U';

  // Scroll effect: shrink header + add shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userData');
    localStorage.clear(); // Or selectively clear
    navigate('/');
    window.location.reload();
  };

  return (
    <>
      {/* Desktop Header */}
      <header className={`hidden lg:block fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur shadow-soft py-3' 
          : 'bg-gradient-to-r from-navy to-navy-light py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3">
            <img
              src={exxonLogo}
              alt="ExxonMobil Nigeria Retirees"
              className="h-12 w-12 rounded-full bg-white object-cover shadow-md ring-2 ring-white/40"
            />
            <div className="hidden lg:block">
              <h1 className={`font-display text-lg font-bold leading-tight tracking-tight ${scrolled ? 'text-navy' : 'text-white'}`}>
                Retirees Portal
              </h1>
              <p className={`text-xs ${scrolled ? 'text-brand' : 'text-slate-300'}`}>
                Welcome Home, Family
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative py-1 text-[15px] font-semibold transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:rounded-full after:bg-brand after:transition-all ${
                    isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                  } ${
                    scrolled
                      ? isActive ? 'text-brand' : 'text-navy hover:text-brand'
                      : isActive ? 'text-white' : 'text-white/80 hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right Side: Auth + Icons */}
          <div className="flex items-center space-x-6">
            {/* Notifications */}
            <button 
              onClick={isOpen} // Uses prop from Homepage
              className="relative"
            >
              <FiBell className={`text-2xl ${scrolled ? 'text-navy' : 'text-white'} hover:text-brand transition`} />
              {notifications && notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>

            {/* User Menu */}
            {isLoggedIn && userData && userData.role === "member" ? (
              <div className="flex items-center space-x-4">
                {/* Avatar + Welcome greeting */}
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-white/20 border-2 border-white/30 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {avatarUrl
                      ? <img src={avatarUrl} alt={userData.fullname} className="w-full h-full object-cover" />
                      : avatarInitial}
                  </div>
                  <span className={`hidden xl:inline font-semibold text-sm whitespace-nowrap ${scrolled ? 'text-navy' : 'text-white'}`}>
                    Welcome, {firstName}
                  </span>
                </div>

                <button 
                  onClick={() => navigate(`/dashboard/${userData._id}`)}
                  className="flex items-center gap-2 bg-brand text-white px-5 py-2.5 rounded-full font-semibold hover:bg-brand-dark transition shadow-md"
                >
                  <FiUser /> My Dashboard
                </button>
                <button 
                  onClick={handleLogout}
                  className="text-white hover:text-brand transition"
                >
                  <FiLogOut className="text-xl" />
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <button 
                  onClick={() => navigate('/signin')}
                  className="px-6 py-2.5 border-2 border-white/80 text-white rounded-full font-semibold hover:bg-white hover:text-navy transition"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => navigate('/signup')}
                  className="px-6 py-2.5 bg-brand text-white rounded-full font-semibold hover:bg-brand-dark transition shadow-md"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 bg-navy z-40 lg:hidden">
        <div className="flex items-center justify-between px-5 py-3">
          <NavLink to="/">
            <img src={exxonLogo} alt="ExxonMobil" className="h-10 rounded-full" />
          </NavLink>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white text-2xl"
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-navy z-50 pt-16 px-5 overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-5 text-white text-2xl"
            >
              <FiX />
            </button>

            <nav className="space-y-3 text-lg">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-white py-2 border-b border-gray-700"
              >
                Home
              </NavLink>

              <NavLink
                to="/benefits"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-white py-2 border-b border-gray-700"
              >
                Benefits
              </NavLink>

              <NavLink
                to="/resources"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-white py-2 border-b border-gray-700"
              >
                Resources
              </NavLink>

              

              <NavLink
                to="/support"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-white py-2 border-b border-gray-700"
              >
                Support
              </NavLink>

              

              <NavLink
               to="/faqs"
               onClick={() => setMobileMenuOpen(false)}
               className="block text-white py-2 border-b border-gray-700"
              >
               FAQS
              </NavLink>

              {/* Auth Area */}
              <div className="pt-5 space-y-3 pb-10">
                {isLoggedIn ? (
                  <>
                    {/* Avatar + Welcome greeting */}
                    <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 mb-1">
                      <div className="w-11 h-11 rounded-full overflow-hidden bg-white/20 border-2 border-white/30 flex items-center justify-center text-white font-bold flex-shrink-0">
                        {avatarUrl
                          ? <img src={avatarUrl} alt={userData?.fullname} className="w-full h-full object-cover" />
                          : avatarInitial}
                      </div>
                      <div>
                        <p className="text-white font-bold text-base leading-tight">Welcome, {firstName}</p>
                        <p className="text-gray-300 text-xs">Great to have you back</p>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate(`/dashboard/${userData?._id}`)}
                      className="w-full bg-brand text-white py-3 rounded-xl font-semibold text-base"
                    >
                      My Dashboard
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-white py-3 border border-white rounded-xl text-base"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        navigate('/signin');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full bg-white text-navy py-3 rounded-xl font-semibold text-base"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        navigate('/signup');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full bg-brand text-white py-3 rounded-xl font-semibold text-base"
                    >
                      Register
                    </button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20"></div>
    </>
  );
};

export default Header;

