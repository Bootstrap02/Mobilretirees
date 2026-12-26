// src/Pages/DuesPayment.js
// Public "Pay your dues" page — route: /duespayment  (no login, no id in the URL).
//
// 1. The member types ONLY their last name (surname) and searches.
// 2. They pick themselves from the list of matches.
// 3. They enter the AMOUNT they paid (required — the admin checks it against the receipt).
// 4. They send proof of payment: a receipt (image or PDF)  OR  the 6-digit code  — either one is enough, both is fine.
//
// Old links (/duespayment/:id and /payment/:id, e.g. from emails already sent) are redirected here by App.js.

import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiLoader, FiCheckCircle, FiArrowLeft, FiSearch, FiUpload, FiFileText, FiX } from 'react-icons/fi';

const API = 'https://emran-backend.onrender.com/mobilcreateuser';
const MAX_BYTES = 5 * 1024 * 1024; // 5MB — same limit the server enforces
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

const formatSize = (bytes) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`);

const DuesPayment = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Step 1 — find yourself
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState(null);       // null = not searched yet, [] = searched, nobody found
  const [truncated, setTruncated] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [selected, setSelected] = useState(null);

  // Step 2 — proof of payment
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [fileError, setFileError] = useState('');
  const [token, setToken] = useState('');
  const [amount, setAmount] = useState('');         // digits only, e.g. '40000' (shown with commas)

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Image preview for the chosen receipt (PDFs just show their file name). Revoked when replaced/removed.
  useEffect(() => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreviewUrl('');
    return undefined;
  }, [file]);

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const name = query.trim().split(/\s+/)[0] || '';
    if (name.length < 2) {
      setSearchError('Please type your last name (surname), at least 2 letters.');
      return;
    }
    setQuery(name); // keep only one word, so it is clear only one name is used
    setSearching(true);
    setSearchError('');
    setResults(null);
    setSelected(null);
    setMessage({ type: '', text: '' });
    try {
      const res = await axios.get(`${API}/searchmembers`, { params: { name } });
      setResults(res.data?.users || []);
      setTruncated(Boolean(res.data?.truncated));
    } catch (err) {
      setSearchError(err.response?.data?.message || 'Search failed. Please check your connection and try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleFileChange = (e) => {
    const picked = e.target.files && e.target.files[0];
    setFileError('');
    if (!picked) return;
    if (!ALLOWED_TYPES.includes(picked.type)) {
      setFile(null);
      setFileError('Please choose an image (JPG, PNG, WEBP) or a PDF.');
      e.target.value = '';
      return;
    }
    if (picked.size > MAX_BYTES) {
      setFile(null);
      setFileError('That file is too large. Please choose one smaller than 5MB.');
      e.target.value = '';
      return;
    }
    setFile(picked);
  };

  const removeFile = () => {
    setFile(null);
    setFileError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const tokenOk = /^\d{6}$/.test(token);
  const hasProof = Boolean(file) || tokenOk;
  const amountNumber = Number(amount);
  const amountOk = amount !== '' && Number.isFinite(amountNumber) && amountNumber > 0;
  const canSubmit = Boolean(selected) && amountOk && hasProof && !loading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!selected) {
      setMessage({ type: 'error', text: 'Please search for your last name (surname) and select yourself from the list.' });
      return;
    }
    if (!amountOk) {
      setMessage({ type: 'error', text: 'Please enter the amount you paid. It must match your receipt.' });
      return;
    }
    if (token && !tokenOk) {
      setMessage({ type: 'error', text: 'The code must be exactly 6 digits. Clear it if you are uploading a receipt instead.' });
      return;
    }
    if (!hasProof) {
      setMessage({ type: 'error', text: 'Please upload your receipt (image or PDF) OR enter the 6-digit code.' });
      return;
    }

    const form = new FormData();
    form.append('userId', selected._id);
    form.append('amount', String(amountNumber));
    if (tokenOk) form.append('token', token);
    if (file) form.append('receipt', file);

    setLoading(true);
    try {
      // No Content-Type header on purpose: the browser adds it, including the multipart boundary.
      const response = await axios.post(`${API}/submitduesproof`, form);
      // The server echoes back the amount it actually saved; showing it lets the member (and you, when testing) see it was recorded.
      const recorded = Number(response.data?.amount);
      const base = response.data?.message || 'Payment proof submitted successfully. Admin will verify shortly.';
      setMessage({ type: 'success', text: recorded > 0 ? `${base} Amount recorded: \u20a6${recorded.toLocaleString('en-NG')}.` : base });
      setFile(null);
      setToken('');
      setAmount('');
      setSelected(null);
      setResults(null);
      setQuery('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to submit. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-navy-dark to-navy-light text-white py-12 px-4">
      <div className="max-w-4xl mx-auto">

        <button onClick={goBack} className="flex items-center gap-2 mb-8 text-white hover:underline">
          <FiArrowLeft /> Back
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold mb-4">Annual Membership Dues Payment</h1>
          <p className="text-xl opacity-90">Please transfer your dues to the account below.</p>
        </div>

        {/* Bank Details */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 mb-12 border border-white/20">
          <p className="text-xl mb-3"><strong>Bank:</strong> UBA</p>
          <p className="text-xl mb-3"><strong>Account Name:</strong> EXXONMOBIL RETIREES ASSOCIATION OF NIGERIA</p>
          <p className="text-xl mb-6"><strong>Account Number:</strong> 1028320811</p>
          <p className="opacity-90">
            After making your transfer, find your name below and upload your payment receipt.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-white/20 space-y-10">

          {/* STEP 1 — find yourself */}
          <section>
            <h2 className="text-2xl font-bold mb-2">1. Find your name</h2>
            <p className="opacity-90 mb-4">
              Type <strong>only your last name (surname)</strong> &mdash; just one name, nothing else &mdash; then press Search.
            </p>
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Your last name (surname) only"
                autoComplete="off"
                className="flex-1 px-6 py-4 text-xl bg-white/20 border border-white/30 rounded-xl placeholder-white/60 focus:outline-none focus:border-brand"
              />
              <button
                type="submit"
                disabled={searching}
                className={`px-8 py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-2 transition ${searching ? 'bg-gray-600 cursor-not-allowed' : 'bg-brand hover:bg-brand-dark'}`}
              >
                {searching ? <FiLoader className="animate-spin" /> : <FiSearch />} Search
              </button>
            </form>

            {searchError && (
              <p className="mt-4 p-4 rounded-xl bg-red-600/20 border border-red-400 text-red-200">{searchError}</p>
            )}

            {results && results.length === 0 && (
              <p className="mt-4 p-4 rounded-xl bg-white/10 border border-white/20">
                No member found with that last name. Check the spelling and try again, or contact EMRAN support.
              </p>
            )}

            {results && results.length > 0 && (
              <div className="mt-6">
                <p className="mb-3 opacity-90">Tap your name:</p>
                <ul className="space-y-3">
                  {results.map((u) => {
                    const isSelected = selected && selected._id === u._id;
                    return (
                      <li key={u._id}>
                        <button
                          type="button"
                          onClick={() => setSelected(u)}
                          aria-pressed={isSelected}
                          className={`w-full text-left px-6 py-4 rounded-xl border transition flex items-center justify-between gap-4 ${isSelected ? 'bg-brand/30 border-brand' : 'bg-white/10 border-white/20 hover:bg-white/20'}`}
                        >
                          <span>
                            <span className="block text-lg font-semibold">{u.fullname}</span>
                            {u.emailHint && <span className="block text-sm opacity-70">{u.emailHint}</span>}
                          </span>
                          {isSelected && <FiCheckCircle className="text-2xl shrink-0" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {truncated && (
                  <p className="mt-3 text-sm opacity-80">
                    Many names match. Only the first {results.length} are shown &mdash; the email hint under each name can help you spot yours.
                  </p>
                )}
              </div>
            )}
          </section>

          {/* STEP 2 — proof of payment */}
          <section>
            <h2 className="text-2xl font-bold mb-2">2. Send your proof of payment</h2>
            <p className="opacity-90 mb-6">
              Enter the <strong>amount you paid</strong>, then upload your receipt <strong>OR</strong> enter the 6-digit code &mdash; <strong>you only need one of those two</strong> (sending both is fine too).
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Amount paid — required; the admin checks it against the receipt */}
              <div>
                <label htmlFor="dues-amount" className="block text-lg font-medium mb-1">
                  Amount you paid (&#8358;) <span className="text-red-300" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <p className="text-sm opacity-80 mb-3">Type the exact amount shown on your receipt, for example 40,000.</p>
                <div className="flex items-center rounded-xl bg-white/20 border border-white/30 focus-within:border-brand">
                  <span className="pl-6 pr-2 text-2xl font-semibold opacity-80" aria-hidden="true">&#8358;</span>
                  <input
                    id="dues-amount"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    required
                    value={amount ? Number(amount).toLocaleString('en-NG') : ''}
                    onChange={(e) => setAmount(e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 9))}
                    placeholder="e.g. 40,000"
                    className="flex-1 min-w-0 py-5 pr-6 text-3xl font-mono bg-transparent focus:outline-none placeholder-white/40"
                  />
                </div>
              </div>

              {/* Receipt */}
              <div>
                <label className="block text-lg font-medium mb-3">Payment receipt (image or PDF)</label>
                <input
                  ref={fileInputRef}
                  id="dues-receipt"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {!file ? (
                  <label
                    htmlFor="dues-receipt"
                    className="flex flex-col items-center justify-center gap-2 px-6 py-8 border-2 border-dashed border-white/40 rounded-xl cursor-pointer hover:bg-white/10 transition text-center"
                  >
                    <FiUpload className="text-3xl" />
                    <span className="text-lg font-semibold">Tap to choose a receipt</span>
                    <span className="text-sm opacity-70">JPG, PNG, WEBP or PDF &middot; up to 5MB</span>
                  </label>
                ) : (
                  <div className="flex items-center gap-4 p-4 bg-white/10 border border-white/20 rounded-xl">
                    {previewUrl ? (
                      <img src={previewUrl} alt="Receipt preview" className="w-20 h-20 object-cover rounded-lg bg-white/20" />
                    ) : (
                      <div className="w-20 h-20 flex items-center justify-center rounded-lg bg-white/20"><FiFileText className="text-3xl" /></div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{file.name}</p>
                      <p className="text-sm opacity-70">{formatSize(file.size)}</p>
                    </div>
                    <button type="button" onClick={removeFile} aria-label="Remove receipt" className="p-3 rounded-full hover:bg-white/20 transition">
                      <FiX className="text-2xl" />
                    </button>
                  </div>
                )}
                {fileError && <p className="mt-3 text-red-200">{fileError}</p>}
              </div>

              <div className="flex items-center gap-4 text-xl font-bold opacity-80" aria-hidden="true">
                <span className="flex-1 h-px bg-white/30" /> OR <span className="flex-1 h-px bg-white/30" />
              </div>

              {/* 6-digit code (kept as the backup option) */}
              <div>
                <label className="block text-lg font-medium mb-3">Last 6 digits of your transaction reference</label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={token}
                  onChange={(e) => setToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  onPaste={(e) => {
                    // A pasted bank reference is usually longer than 6 characters (e.g. "TRX 20261211483920").
                    // The page asks for the LAST 6 digits, so keep those instead of cutting off the end.
                    const digits = (e.clipboardData.getData('text') || '').replace(/\D/g, '');
                    if (digits) { e.preventDefault(); setToken(digits.slice(-6)); }
                  }}
                  placeholder="e.g. 483920"
                  className="w-full px-6 py-5 text-3xl font-mono text-center bg-white/20 border border-white/30 rounded-xl focus:outline-none focus:border-brand"
                />
              </div>

              <button
                type="submit"
                disabled={!canSubmit}
                className={`w-full py-5 rounded-xl font-bold text-xl transition ${!canSubmit ? 'bg-gray-600 cursor-not-allowed opacity-70' : 'bg-brand hover:bg-brand-dark'}`}
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin inline mr-2" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <FiCheckCircle className="inline mr-2" />
                    Confirm Payment
                  </>
                )}
              </button>
              {!selected && (
                <p className="text-center text-sm opacity-80">Select your name in step 1 and enter the amount you paid to continue.</p>
              )}

              {message.text && (
                <div
                  className={`mt-6 p-5 rounded-xl text-center text-lg ${
                    message.type === 'success'
                      ? 'bg-green-600/20 border border-green-400 text-green-200'
                      : 'bg-red-600/20 border border-red-400 text-red-200'
                  }`}
                >
                  {message.text}
                </div>
              )}
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DuesPayment;

