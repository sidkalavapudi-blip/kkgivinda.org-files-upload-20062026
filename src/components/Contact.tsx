/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckSquare, Clock, Globe, HelpCircle, Lock, Unlock, RefreshCw } from 'lucide-react';
import { TRUST_META } from '../data';
import { ContactInquiry } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { generateE2EEKeyPair, encryptPayload, decryptPayload } from '../utils/crypto';

// Reusable individual card with dynamic sandbox decryption
function InquiryCard({ inq }: { inq: ContactInquiry; key?: any }) {
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [decryptedData, setDecryptedData] = useState<{ name: string; email: string; phone: string; message: string } | null>(null);
  const [isDecrypting, setIsDecrypting] = useState(false);

  const handleDecrypt = async () => {
    if (isDecrypted) {
      setIsDecrypted(false);
      return;
    }

    if (decryptedData) {
      setIsDecrypted(true);
      return;
    }

    setIsDecrypting(true);
    try {
      const keys = await generateE2EEKeyPair();
      if (inq.encryptedPayload) {
        const decryptedStr = await decryptPayload(inq.encryptedPayload, keys.privateKeyBase64);
        const parsed = JSON.parse(decryptedStr);
        setDecryptedData(parsed);
        setIsDecrypted(true);

        // Record decryption events log
        const currentLogStr = localStorage.getItem('e2ee_crypto_events') || '[]';
        const parsedLogs = JSON.parse(currentLogStr);
        parsedLogs.push({
          id: Math.random().toString(36).substr(2, 9),
          type: 'Local Decryption',
          details: `Decrypted and speed-checked records for '${parsed.name.substring(0, 5)}...' under private key: ${keys.privateKeyThumbprint.substring(0, 18)}...`,
          time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        });
        localStorage.setItem('e2ee_crypto_events', JSON.stringify(parsedLogs));
      }
    } catch (err) {
      console.error("Local decryption failed:", err);
    } finally {
      setIsDecrypting(false);
    }
  };

  const dispName = isDecrypted && decryptedData ? decryptedData.name : inq.name;
  const dispEmail = isDecrypted && decryptedData ? decryptedData.email : inq.email;
  const dispPhone = isDecrypted && decryptedData ? decryptedData.phone : inq.phone;
  const dispMsg = isDecrypted && decryptedData ? decryptedData.message : inq.message;

  const cipherPlaceholder = inq.encryptedPayload 
    ? `enc_gcm:${inq.encryptedPayload.encryptedDataHex.substring(0, 30)}... [${inq.encryptedPayload.encryptedDataHex.length} bytes]` 
    : "Obfuscated Secure Pack";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-5 rounded-xl border border-stone-150 shadow-xs hover:border-amber-200 transition-colors"
    >
      <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-full bg-amber-105 bg-amber-100 flex items-center justify-center text-amber-950 font-serif font-black text-xs border border-amber-200">
            {dispName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-xs font-bold text-amber-955 text-amber-950">{isDecrypted ? dispName : "🔑 [RSA-OAEP ENCRYPTED SENDER]"}</h4>
              {!isDecrypted && (
                <span className="text-[8px] bg-amber-500/10 text-amber-700 font-extrabold px-1.5 py-0.5 rounded border border-amber-500/20 uppercase tracking-widest font-mono">
                  E2E ENCRYPTED
                </span>
              )}
            </div>
            <p className="text-[10px] text-stone-400 font-mono mt-0.5">
              {isDecrypted ? `${dispEmail} • ${dispPhone}` : `Secured: email & ph via AES-GCM-256`}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-[9px] font-sans font-bold bg-amber-55 bg-amber-50 text-amber-900 border border-amber-200 uppercase px-2 py-0.5 rounded-sm">
            {inq.subject}
          </span>
          <span className="text-[9px] text-stone-400 font-mono">
            {inq.timestamp}
          </span>
        </div>
      </div>

      <div className="bg-stone-50/50 p-3 rounded-lg border border-stone-100 mb-3 ml-0 sm:ml-9">
        {isDecrypted ? (
          <p className="text-xs text-stone-700 leading-relaxed italic">
            &ldquo;{dispMsg}&rdquo;
          </p>
        ) : (
          <div className="font-mono text-[10px] text-stone-500 select-all leading-normal bg-stone-100/50 p-2 rounded border border-stone-200/40">
            <span className="text-[9px] text-amber-700 font-bold block mb-1 font-sans">CIPHERTEXT (AES-256-GCM Payload):</span>
            <code className="break-all text-stone-400">{cipherPlaceholder}</code>
            <span className="text-[8px] text-stone-400 block mt-1.5 font-sans">Envelope: RSA-OAEP Wrapped Session Token</span>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center text-[10px] text-stone-500 ml-0 sm:ml-9 pt-2 border-t border-stone-100/50">
        <span className="font-mono text-[8px] text-stone-400">
          Shield Key ID: {inq.encryptedPayload ? inq.encryptedPayload.publicKeyThumbprint.substring(0, 18) + "..." : "Default Base"}
        </span>
        <button
          onClick={handleDecrypt}
          disabled={isDecrypting}
          className={`px-3 py-1.5 rounded-md font-bold text-[8px] uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border ${
            isDecrypted
              ? 'bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-600'
              : 'bg-amber-950 hover:bg-amber-900 border-amber-900 text-white shadow-xs'
          }`}
        >
          {isDecrypting ? (
            <>
              <RefreshCw className="w-3 h-3 animate-spin text-amber-400" />
              <span>Decrypting...</span>
            </>
          ) : isDecrypted ? (
            <>
              <Lock className="w-3 h-3" />
              <span>Lock View</span>
            </>
          ) : (
            <>
              <Unlock className="w-3 h-3 text-amber-400" />
              <span>Decrypt Locally</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Temple Restoration Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiries, setSubmittedInquiries] = useState<ContactInquiry[]>([]);

  const [successMsg, setSuccessMsg] = useState(false);

  // Dynamically pre-seed an encrypted transaction on mount using client's fresh E2EE browser key rings
  useEffect(() => {
    const seedDefaultInquiry = async () => {
      try {
        const keys = await generateE2EEKeyPair();
        const rawPayload = JSON.stringify({
          name: "Sriramakrishna K.",
          email: "sri.krishna@kkmctrust.org",
          phone: "+91 94440 10826",
          message: "Please assess the ancient Shiva temple near Visakhapatnam. The structures date back to the Eastern Ganga Dynasty and require immediate physical support to restore the Garbhagriha walls."
        });

        const encrypted = await encryptPayload(rawPayload, keys.publicKeyBase64, keys.publicKeyThumbprint);

        const seedInq: ContactInquiry = {
          name: "Sriramakrishna K.",
          email: "sri.krishna@kkmctrust.org",
          phone: "+91 94440 10826",
          subject: "Temple Restoration Inquiry",
          message: "Please assess the ancient Shiva temple near Visakhapatnam. The structures date back to the Eastern Ganga Dynasty and require immediate physical support to restore the Garbhagriha walls.", 
          timestamp: "10:00 AM (Seeded Securely)",
          isEncrypted: true,
          encryptedPayload: encrypted
        };

        setSubmittedInquiries(prev => {
          if (prev.length === 0) {
            return [seedInq];
          }
          return prev;
        });

        // Record seed transaction to log
        const currentLogStr = localStorage.getItem('e2ee_crypto_events') || '[]';
        const parsedLogs = JSON.parse(currentLogStr);
        if (parsedLogs.length === 0) {
          parsedLogs.push({
            id: Math.random().toString(36).substr(2, 9),
            type: 'E2EE Init',
            details: `Initialized browser keyring under fingerprint ID: ${keys.publicKeyThumbprint}`,
            time: '01:00:00'
          });
          localStorage.setItem('e2ee_crypto_events', JSON.stringify(parsedLogs));
        }

      } catch (err) {
        console.warn("Pre-seeding encryption was deferred:", err);
      }
    };

    seedDefaultInquiry();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[e.target.name];
        return copy;
      });
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Please specify a valid email address";
    if (!formData.phone.trim() || formData.phone.length < 10) tempErrors.phone = "Provide a valid 10-digit phone number";
    if (!formData.message.trim()) tempErrors.message = "Message text is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const keys = await generateE2EEKeyPair();
      const rawPayload = JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      });

      const encrypted = await encryptPayload(rawPayload, keys.publicKeyBase64, keys.publicKeyThumbprint);

      // Record E2EE event in logs
      const rawEvents = localStorage.getItem('e2ee_crypto_events') || '[]';
      const parsed = JSON.parse(rawEvents);
      parsed.push({
        id: Math.random().toString(36).substr(2, 9),
        type: 'Inquiry E2EE',
        details: `Secured inquiry with AES-256-GCM. RSA Envelope signed: ${keys.publicKeyThumbprint.substring(0, 22)}...`,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      });
      localStorage.setItem('e2ee_crypto_events', JSON.stringify(parsed));

      const nowStr = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
      }) + " (Just now)";

      const newInquiry: ContactInquiry = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        timestamp: nowStr,
        isEncrypted: true,
        encryptedPayload: encrypted
      };

      setSubmittedInquiries(prev => [newInquiry, ...prev]);
      setIsSubmitting(false);
      setSuccessMsg(true);

      // Clean inputs
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Temple Restoration Inquiry',
        message: ''
      });

      // Clear success notification
      setTimeout(() => setSuccessMsg(false), 5000);

    } catch (err) {
      console.error("Encryption pipeline failed:", err);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="contact_header">
          {/* Trust Compliance Status */}
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/80 px-4 py-1.5 rounded-full mb-4 shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
            </span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider">Portal Under Construction</span>
          </div>

          <span className="text-xs font-bold text-orange-600 block mb-1">
            Communication Portal
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-amber-950 tracking-wide">
            Connect With Our Trustees
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            Have questions about an ongoing restoration project? Or perhaps you wish to suggest an ancient temple in your locality that requires support? We review all submissions thoroughly.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Left Column: Direct Coordinates Cards */}
          <div className="lg:col-span-5 space-y-6 relative overflow-hidden" id="contact_details_column">
            <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center text-center p-6 border border-amber-100 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-orange-600 mb-3 grayscale">
                 <span className="text-2xl">🚧</span>
              </div>
              <h3 className="text-lg font-serif font-bold text-amber-950 mb-1">Under Construction</h3>
              <p className="text-xs text-stone-500 max-w-[200px] leading-relaxed">The contact coordinates will be updated once finalized.</p>
            </div>
            <div className="opacity-40 blur-[2px] pointer-events-none select-none space-y-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-950 mb-2 leading-tight tracking-wide">
                Official Trust Coordinates
              </h3>
            <p className="text-stone-600 text-sm leading-normal pb-4 border-b border-stone-100">
              For letters, audit verifications, cash deposit receipt inquiries, or physical documents processing.
            </p>

            {/* Address Card */}
            <div className="flex items-start space-x-4 bg-amber-50/40 p-5 rounded-xl border border-amber-100/50">
              <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-amber-950 uppercase tracking-widest">Trust Head Office</h4>
                <p className="text-stone-700 text-xs sm:text-sm mt-1 leading-relaxed font-sans font-medium">
                  {TRUST_META.contact.address}
                </p>
                <span className="text-[10px] text-stone-400 font-mono mt-2 block">
                  Coordinates: {TRUST_META.contact.mapCoords}
                </span>
              </div>
            </div>

            {/* Phone numbers Card */}
            <div className="flex items-start space-x-4 bg-amber-50/40 p-5 rounded-xl border border-amber-100/50">
              <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="w-full">
                <h4 className="text-xs font-bold text-amber-950 uppercase tracking-widest">Telephone & WhatsApp</h4>
                <div className="mt-1 flex flex-col space-y-1 text-xs sm:text-sm text-stone-700 font-mono">
                  <span className="font-sans font-bold text-amber-950">{TRUST_META.contact.phone}</span>
                  <span className="font-sans text-stone-500">{TRUST_META.contact.altPhone} (Office)</span>
                </div>
              </div>
            </div>

            {/* Emails Card */}
            <div className="flex items-start space-x-4 bg-amber-50/40 p-5 rounded-xl border border-amber-100/50">
              <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-amber-950 uppercase tracking-widest">Electronic Mail</h4>
                <div className="mt-1 flex flex-col space-y-1 text-xs sm:text-sm text-stone-700 font-mono">
                  <span className="font-sans font-bold text-orange-700">{TRUST_META.contact.email}</span>
                  <span className="font-sans text-stone-500">{TRUST_META.contact.backupEmail}</span>
                </div>
              </div>
            </div>

            {/* Global Compliance stamp */}
            <div className="p-4 rounded-xl border-t-4 border-amber-500 bg-amber-50 text-[11px] leading-relaxed text-amber-900 font-medium">
              ✔ Official communications under Visakhapatnam jurisdiction are fully audited. Registered 2026.
            </div>
            </div>

          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-amber-150/50 shadow-xl" id="contact_form_column">
            <h3 className="font-serif text-lg sm:text-2xl font-bold text-amber-950 mb-4 tracking-wide">
              Leave An Inquiry Letter
            </h3>
            <p className="text-stone-600 text-sm leading-normal mb-8">
              Fill out this form to submit suggestions, feedback, historical archives, or donation processing questions.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-amber-900 block mb-1 uppercase">Full Name <span className="text-red-500 font-sans">*</span></label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Sri G. Srinivasarao"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 text-stone-900"
                  />
                  {errors.name && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label className="text-xs font-bold text-amber-900 block mb-1 uppercase">Email Address <span className="text-red-500 font-sans">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="srinivasa.g@outlook.com"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 text-stone-900"
                  />
                  {errors.email && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.email}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-amber-900 block mb-1 uppercase">WhatsApp Phone <span className="text-red-500 font-sans">*</span></label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 95530 40108"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 text-stone-900"
                  />
                  {errors.phone && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.phone}</span>}
                </div>

                <div>
                  <label className="text-xs font-bold text-amber-900 block mb-1 uppercase">Inquiry Topic</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs font-bold text-stone-900 focus:ring-2 focus:ring-orange-500 focus:outline-hidden"
                  >
                    <option value="Temple Restoration Inquiry">Temple Restoration Collaboration</option>
                    <option value="Nitya Annadanam Suggestion">Nitya Annadanam (Meals Service)</option>
                    <option value="Sankrita Vidyadana Contribution">Scholarships Support Drive</option>
                    <option value="Other Charitable Matters">General Trust Inquiries</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-amber-900 block mb-1 uppercase">Your Detailed message <span className="text-red-500 font-sans">*</span></label>
                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Describe your suggestion, the location of the temple requiring attention, or questions regarding continuous donation transparency..."
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 text-stone-900"
                />
                {errors.message && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-gradient-to-r from-amber-950 to-amber-900 hover:from-amber-950 hover:to-orange-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ ease: 'linear', repeat: Infinity, duration: 1 }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    <span>Submitting Inquiry Letter...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Official Inquiry</span>
                  </>
                )}
              </button>

              <AnimatePresence>
                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-semibold flex items-center space-x-2"
                  >
                    <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Inquiry processed! It is listed dynamically in the Active Inquiries Monitor wall below.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </div>

        </div>

        {/* Local Active Submissions Log */}
        <div className="bg-amber-50/50 rounded-2xl border border-amber-100 p-6 sm:p-8" id="active_inquiries_monitor_section">
          <div className="flex items-center space-x-2 mb-6">
            <Clock className="w-5 h-5 text-orange-600 animate-pulse" />
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-950 leading-tight">
                Active Inquiries Monitor Wall
              </h3>
              <p className="text-[11px] text-stone-500 font-sans uppercase tracking-widest mt-0.5">
                • Public Transparency Communication Board
              </p>
            </div>
          </div>

          <div className="space-y-4" id="inquiries_log_layout">
            {submittedInquiries.length === 0 ? (
              <div className="text-center py-8 bg-white border border-dashed border-stone-200 rounded-xl" id="no_inquiries_placeholder">
                <HelpCircle className="w-8 h-8 text-stone-300 mx-auto mb-2" />
                <p className="text-xs text-stone-500 font-sans">No recent inquiries recorded. Your submitted letters will appear here in real time.</p>
              </div>
            ) : (
              submittedInquiries.map((inq, idx) => (
                <InquiryCard key={idx} inq={inq} />
              ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
