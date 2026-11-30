import React from 'react';
import { NavLink } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Seo from './Seo';

/* Shared layout for legal pages (Privacy Policy, Terms of Service) */
const LegalPage = ({ title, description, canonical, updated, intro, sections }) => (
  <>
    <Seo title={title} description={description} canonical={canonical} />
    <Header />
    <main className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-gradient-to-br from-[#001F5B] to-[#0A3D6B] text-white rounded-3xl p-8 md:p-12 mb-10 shadow-lg">
          <p className="text-sm uppercase tracking-widest text-white/70 mb-2">
            ExxonMobil Retirees Association of Nigeria (EMRAN)
          </p>
          <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
          <p className="text-white/80 mt-3 text-sm">Last updated: {updated}</p>
        </div>

        <div className="bg-white rounded-3xl shadow p-6 md:p-10 text-gray-700 leading-relaxed">
          {intro.map((p, i) => (
            <p key={i} className="mb-4">{p}</p>
          ))}

          <nav aria-label="Contents" className="my-8 p-5 bg-gray-50 rounded-2xl border border-gray-200">
            <p className="font-semibold text-[#001F5B] mb-3">Contents</p>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              {sections.map((s, i) => (
                <li key={i}>
                  <a href={`#s${i + 1}`} className="text-[#001F5B] hover:text-[#E30613] hover:underline">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {sections.map((s, i) => (
            <section key={i} id={`s${i + 1}`} className="mb-8 scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-bold text-[#001F5B] mb-3">
                {i + 1}. {s.heading}
              </h2>
              {(s.body || []).map((p, j) => (
                <p key={j} className="mb-3">{p}</p>
              ))}
              {s.list && (
                <ul className="list-disc pl-6 space-y-2 mb-3">
                  {s.list.map((li, k) => (
                    <li key={k}>{li}</li>
                  ))}
                </ul>
              )}
              {(s.after || []).map((p, j) => (
                <p key={`a${j}`} className="mb-3">{p}</p>
              ))}
            </section>
          ))}

          <div className="mt-10 pt-6 border-t border-gray-200 text-sm flex flex-wrap gap-6">
            <NavLink to="/privacy" className="text-[#001F5B] hover:text-[#E30613] underline">Privacy Policy</NavLink>
            <NavLink to="/terms" className="text-[#001F5B] hover:text-[#E30613] underline">Terms of Service</NavLink>
            <NavLink to="/support" className="text-[#001F5B] hover:text-[#E30613] underline">Support Center</NavLink>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default LegalPage;
