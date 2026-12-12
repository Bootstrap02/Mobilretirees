


// pages/Dues.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import axios from 'axios';

// ── Dates ────────────────────────────────────────────────────────────────────
// The date shown for a payment is the UPDATED date (it changes whenever the record is paid or edited);
// if there is no updated date it falls back to the CREATED date. Unpaid years show '—'.
const stampOf = (entry) => (entry && (entry.updatedAt || entry.createdAt || entry.paidAt)) || null;
const fmtDate = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  return isNaN(d.getTime()) ? '—' : d.toLocaleDateString();
};

// Turns a stored user record into what the page displays (kept outside the component so it has no hook dependencies)
const buildDuesView = (storedUser) => {
  const duesMap = storedUser.dues || {};
  const registrationData = storedUser.registration || {};
  const currentYear = new Date().getFullYear().toString();

  const duesArray = Object.entries(duesMap).map(([year, data]) => ({
    year,
    amount: data.amount || 0,
    date: data.payment ? fmtDate(stampOf(data)) : '—',
    status: data.payment ? 'Paid' : 'Unpaid',
    payment: data.payment,
    dueDate: data.dueDate,
  }));

  duesArray.sort((a, b) => Number(b.year) - Number(a.year));

  
  

  const currentYearData = duesMap[currentYear];

  const status =
    currentYearData && currentYearData.payment
      ? 'Paid'
      : 'Unpaid';

  

  const nextYear = (parseInt(currentYear) + 1).toString();
  const nextAmount = currentYearData?.amount || 40000;

  return {
    fullname: storedUser.fullname,
    registration: {
      status: registrationData.payment ? 'Paid' : 'Unpaid',
      amount: registrationData.amount || 0,
      date: fmtDate(stampOf(registrationData))
    },
    dues: {
      status,
      
      history: duesArray,
      nextYear,
      nextAmount: `₦${Number(nextAmount).toLocaleString()}`
    }
  };
};

export const Dues = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [id, setId] = useState('');

  useEffect(() => {
    let cancelled = false;
    try {
      const storedUser = JSON.parse(localStorage.getItem('userData'));

      if (!storedUser) {
        navigate('/signin');
        return;
      }
      setId(storedUser._id);

      // 1) Show the copy saved in the browser straight away
      setUser(buildDuesView(storedUser));
      setLoading(false);

      // 2) Then refresh from the server, so a payment recorded or updated since the member last logged in
      //    shows with its CURRENT date instead of the stale saved copy.
      axios.get(`https://emran-backend.onrender.com/mobilcreateuser/getuser/${storedUser._id}`)
        .then((res) => {
          const fresh = res.data?.user;
          if (!fresh || cancelled) return;
          const { messages, ...freshRest } = fresh;          // keep the cached messages shape untouched
          const merged = { ...storedUser, ...freshRest };
          localStorage.setItem('userData', JSON.stringify(merged));
          setUser(buildDuesView(merged));
        })
        .catch(() => { /* offline / server asleep — the saved copy stays */ });
    } catch (error) {
      navigate('/signin');
    }
    return () => { cancelled = true; };
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-3xl font-bold text-navy animate-pulse">
          Loading dues information...
        </div>
      </div>
    );
  }

  const handlePayNext = () => {
    navigate('/duespayment')
  };
  const backToDashboard = () => {
    navigate(`/dashboard/${id}`)
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-6">
           {/* Registration Fee */}
          <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 border-t-8 border-navy">
            <h2 className="text-3xl font-bold text-center mb-8">Registration Fee</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-lg font-semibold">Status</p>
                <p className={`text-2xl font-bold ${
                  user.registration.status === 'Paid'
                    ? 'text-green-700'
                    : 'text-red-700'
                }`}>
                  {user.registration.status}
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold">Amount</p>
                <p className="text-2xl font-bold">
                  ₦{Number(user.registration.amount).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold">Date</p>
                <p className="text-xl">{user.registration.date}</p>
              </div>
            </div>
          </div>

          {/* Hero */}
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-extrabold text-navy mb-8">
              Membership Dues
            </h1>
            <p className="text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Manage your EMRAN dues payments, view history, and stay current with annual contributions.
            </p>
          </div>

          {/* Dues Status Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 border-t-8 border-brand">
            <h2 className="text-4xl font-bold text-navy mb-8 text-center">
              Current Dues Status
            </h2>
            <div className="grid md:grid-cols-2 gap-12 text-center">
              <div className={`p-8 rounded-2xl shadow-lg ${
                user.dues.status === 'Paid'
                  ? 'bg-green-50'
                  : 'bg-red-50'
              }`}>
                <h3 className="text-2xl font-bold mb-4">Status</h3>
                <p className={`text-4xl font-extrabold ${
                  user.dues.status === 'Paid'
                    ? 'text-green-700'
                    : 'text-red-700'
                }`}>
                  {user.dues.status}
                </p>
              </div>

              
            </div>
          </div>

          {/* Dues History */}
          <section className="mb-16">
            <h2 className="text-4xl font-bold text-navy text-center mb-12">
              Payment History
            </h2>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-max">
                  <thead className="bg-navy text-white">
                    <tr>
                      <th className="p-6 text-left text-xl">Year</th>
                      <th className="p-6 text-left text-xl">Amount</th>
                      <th className="p-6 text-left text-xl">Date Paid</th>
                      <th className="p-6 text-left text-xl">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {user.dues.history.map((entry, i) => (
                      <tr key={i} className="border-b hover:bg-gray-50 transition">
                        <td className="p-6 text-lg font-medium">
                          {entry.year}
                        </td>
                        <td className="p-6 text-lg">
                          ₦{Number(entry.amount).toLocaleString()}
                        </td>
                        <td className="p-6 text-lg">
                          {entry.date}
                        </td>
                        <td className="p-6">
                          <span
                            className={`px-6 py-3 rounded-full font-bold text-lg ${
                              entry.status === 'Paid'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {entry.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Pay Next Year's Dues */}
          <div className="bg-gradient-to-r from-brand to-brand-dark text-white rounded-3xl p-16 text-center shadow-2xl">
            <h2 className="text-4xl font-bold mb-8">
              Pay Your {user.dues.nextYear} Dues
            </h2>
            <p className="text-2xl mb-6 opacity-90">
              Annual Membership: {user.dues.nextAmount}
            </p>
            <p className="text-xl mb-12 opacity-90">
              Secure your membership and continue enjoying EMRAN benefits.
            </p>
            <button
              onClick={handlePayNext}
              className="inline-block bg-white hover:bg-gray-100 text-brand font-bold text-2xl px-20 py-8 rounded-full shadow-2xl transition transform hover:scale-110"
            >
              Pay Now
            </button>
          </div>

          {/* Back Button */}
          <div className="text-center mt-16">
            <button
              onClick={backToDashboard}
              className="inline-flex items-center gap-4 text-brand font-bold text-2xl hover:underline"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
