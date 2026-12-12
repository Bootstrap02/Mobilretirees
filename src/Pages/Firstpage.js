// pages/Homepage.jsx — BEAUTIFIED VERSION
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Seo from '../Components/Seo';
import heroImage from '../assets/exxonmobil-logo-white.jpg';
import cacCertificate from '../assets/cac-certificate.jpg';
import NotificationsList from '../Components/Notificationslist';
import AlertModal from '../Components/Alerts';
import axios from "axios";


const Homepage = () => {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('userData'));
  const [notifications, setNotifications] = useState(false);
  // const [loading, setLoading] = useState(false);
  const [alerts, setAlerts] = useState({});
  // const [featuredNews, setFeaturedNews] = useState(null);
  const [allNotifications, setAllNotifications] = useState();

 useEffect(() => {
  const fetchNotifications = async () => {
    try {
      const res = await axios.get('https://emran-backend.onrender.com/mobilcreatenotifications');
      setAllNotifications(res.data.notifications || []);
      localStorage.setItem('notifications', JSON.stringify(res.data.notifications || []));
    } catch (err) {
      console.error('Failed to load notifications:', err);
    }
  };
   const fetchalerts = async () => {
          try {
            const res = await axios.get('https://emran-backend.onrender.com/mobilcreatealert');
           setAlerts(res.data.alerts?.[0] || []);

          } catch (err) {
            console.error('Failed to load alerts:', err);
          }
        };
        const fetchnewsevents = async () => {
          try {
            const res = await axios.get('https://emran-backend.onrender.com/mobilcreatenewsevents');
            const newsList = res.data.newsEvent || [];
            localStorage.setItem('newsevents', JSON.stringify(newsList));
            if (newsList.length > 0) {
        // await setFeaturedNews(newsList?.[0]); // assume first is latest
        // await setLoading(true); // assume first is latest
      }
          } catch (err) {
            console.error('Failed to load new/events:', err);
          }
        };
        const fetchuser = async (id) => {
          try {
            const res = await axios.get(`https://emran-backend.onrender.com/mobilcreateuser/getuser/${id}`);
            const user = res.data.user || [];
            localStorage.setItem('userData', JSON.stringify(user));
          } catch (err) {
            console.error('Failed to load user:', err);
          }
        };
    const userData = JSON.parse(localStorage.getItem('userData'));
    fetchnewsevents();
        fetchalerts();
  fetchNotifications();
  if(userData?._id){
    fetchuser(userData?._id)
  }
}, []);



  const openNotifications= ()=>{
    setNotifications(true)
  }
  const closeNotifications= ()=>{
    setNotifications(false)
  }
  

  // Fade-in animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeIn');
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll('.animate-on-scroll')
      .forEach(el => observer.observe(el));
  }, []);

  return (
    <>
      <Seo
        title="Emran: ExxonMobil Retirees Association of Nigeria"
        description="A Congregation of ExxonMobil Retirees; Former staff members of exxonmobil in Nigeria who come together for welfare, association and common interests."
        canonical="https://emran.center/"
      />
      {/* ================= HERO ================= */}
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light">
        <Header
          isOpen={openNotifications}
          notifications={allNotifications}
        />

        {/* Soft background glow */}
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand/25 blur-3xl"></div>
          <div className="absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-navy-light/60 blur-3xl"></div>
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-5 pb-32 pt-10 sm:px-8 sm:pt-16 lg:flex-row lg:gap-16 lg:pb-40 lg:pt-20">
          {/* Text */}
          <div className="animate-on-scroll max-w-2xl text-center text-white lg:w-1/2 lg:text-left">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand"></span>
              ExxonMobil Retirees Association of Nigeria
            </span>

            <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
              Welcome Home,
              <br />
              <span className="bg-gradient-to-r from-white via-white to-red-300 bg-clip-text text-transparent">
                EMRAN Family
              </span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-slate-200 sm:text-xl">
              Advancing welfare, unity and comradeship for all retirees.
            </p>

            <p className="mb-10 inline-block rounded-lg bg-white/5 px-4 py-2 text-sm text-slate-300 ring-1 ring-white/10">
              Incorporated under CAMA 2020 &nbsp;•&nbsp; Reg. No. 153528 &nbsp;•&nbsp; Serving you since 2020
            </p>

            {/* Buttons */}
            <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              {userData ? (
                <button
                  onClick={() => navigate(`/dashboard/${userData._id}`)}
                  className="btn-primary px-8 py-4 text-lg"
                >
                  Go to My Dashboard
                </button>
              ) : (
                <>
                  <NavLink to="/signin" className="btn-primary px-8 py-4 text-lg">
                    Sign In
                  </NavLink>

                  <NavLink
                    to="/signup"
                    className="btn px-8 py-4 text-lg bg-white text-navy shadow-lg hover:-translate-y-0.5 hover:bg-navy-50"
                  >
                    Create Account
                  </NavLink>
                </>
              )}
            </div>
          </div>

          {/* Emblem */}
          <div className="animate-on-scroll w-full max-w-md lg:w-1/2 lg:max-w-lg">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-white/20 to-transparent blur-xl"></div>
              <div className="relative rounded-[2rem] bg-white p-6 shadow-3xl ring-1 ring-white/40 sm:p-8">
                <img
                  src={heroImage}
                  alt="EMRAN emblem"
                  className="h-auto w-full rounded-2xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="block h-auto w-full" viewBox="0 0 1440 220" preserveAspectRatio="none">
            <path
              fill="#F6F8FC"
              d="M0 120L48 130C96 140 192 160 288 155C384 150 480 120 576 115C672 110 768 130 864 140C960 150 1056 150 1152 145C1248 140 1344 130 1392 125L1440 120V220H0V120Z"
            />
          </svg>
        </div>
      </div>

      {/* ================= CORE PILLARS ================= */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="animate-on-scroll mx-auto max-w-7xl px-5 text-center sm:px-8">
          <span className="eyebrow">Who we are</span>
          <h2 className="section-title mt-3">Our Core Pillars</h2>
          <p className="section-lead mb-14">
            From the EMRAN Constitution &ndash; built for you.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {[
              {
                icon: "🏛️",
                title: "Who We Are",
                desc: "EMRAN is a registered association of ExxonMobil retirees, founded to preserve unity, dignity, and lifelong fellowship.",
                path: "/about",
              },
              {
                icon: "📜",
                title: "Our Purpose",
                desc: "To protect collective interests, promote mutual support, and maintain strong institutional continuity among members.",
                path: "/resources",
              },
              {
                icon: "🤝",
                title: "Our Community",
                desc: "A trusted network built on shared history, transparency, accountability, and mutual respect.",
                path: "/community",
              },
            ].map((item, i) => (
              <div
                key={i}
                onClick={() => navigate(item.path)}
                className="group card-hover cursor-pointer p-8 text-left sm:p-10"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-50 text-3xl ring-1 ring-navy-100 transition group-hover:scale-105 group-hover:bg-brand-50">
                  {item.icon}
                </div>

                <h3 className="mb-3 text-2xl font-bold text-navy">
                  {item.title}
                </h3>

                <p className="mb-6 text-base leading-relaxed text-slate-600">
                  {item.desc}
                </p>

                <span className="inline-flex items-center gap-2 font-semibold text-brand">
                  Learn more
                  <span className="transition group-hover:translate-x-1">→</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRUST ================= */}
      <section className="bg-navy py-20 text-white sm:py-28">
        <div className="animate-on-scroll mx-auto max-w-7xl px-5 text-center sm:px-8">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-red-300">Verified</span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Officially Registered &amp; Trusted</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200">
            Incorporated under CAMA 2020 &bull; Reg. No. 153528
          </p>

          <div className="mx-auto mt-12 max-w-3xl rounded-3xl bg-white/10 p-3 shadow-3xl ring-1 ring-white/20 sm:p-4">
            <img
              src={cacCertificate}
              alt="Official CAC Certificate"
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>

          <p className="mt-10 text-lg text-slate-200">
            Proudly serving ExxonMobil retirees since 2020
          </p>
        </div>
      </section>
      <div>{notifications && <NotificationsList isOpen={openNotifications} onClose={closeNotifications} notifications={allNotifications}/>}</div>
      <div><AlertModal alert={alerts}/></div>
      <Footer />

    </>
  );
};

export default Homepage;
