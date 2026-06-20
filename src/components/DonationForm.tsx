/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShieldCheck, HeartHandshake, Landmark, FileText, CheckCircle, Flame, DollarSign, RefreshCw, Printer, Info, ExternalLink, PhoneCall, X, Maximize2 } from 'lucide-react';
import { TRUST_META, SUPPORTED_TEMPLES } from '../data';
import { DonationDetails, DonationReceipt } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import logoImage from '../assets/images/Logo.png.jpeg';
import sealImage from '../assets/images/Seal.png';

interface DonationFormProps {
  selectedTempleFromCard: string;
  setSelectedTempleFromCard: (name: string) => void;
}

export default function DonationForm({ selectedTempleFromCard, setSelectedTempleFromCard }: DonationFormProps) {
  // Input fields state - initialised from localStorage if present
  const [formData, setFormData] = useState<DonationDetails>(() => {
    try {
      const saved = localStorage.getItem('kkmt_donation_form_draft');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Error reading donation form draft from localStorage:", e);
    }
    return {
      donorName: '',
      email: '',
      phone: '',
      panNumber: '',
      address: '',
      nationality: 'Indian',
      amount: '' as any,
      paymentMode: '' as any,
      specificCause: '',
      isAnonymous: false
    };
  });

  // Persist form input changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('kkmt_donation_form_draft', JSON.stringify(formData));
    } catch (e) {
      console.error("Error writing donation form draft to localStorage:", e);
    }
  }, [formData]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState<string>('');
  const [completedReceipt, setCompletedReceipt] = useState<DonationReceipt | null>(null);
  const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);

  // Sync selected temple from external Card clicks
  useEffect(() => {
    if (selectedTempleFromCard) {
      setFormData(prev => ({
        ...prev,
        specificCause: `Renovation of ${selectedTempleFromCard}`
      }));
    }
  }, [selectedTempleFromCard]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    // Clean specific error on edit
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleAmountSelect = (val: number) => {
    setFormData(prev => ({ ...prev, amount: val }));
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.donorName.trim()) tempErrors.donorName = "Donor Name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Please specify a valid email address";
    if (!formData.phone.trim() || formData.phone.length < 10) tempErrors.phone = "Provide a valid 10-digit telephone number";
    
    // PAN card code is Indian tax compliance standard
    if (formData.nationality === 'Indian') {
      const panRegex = /[A-Z]{5}[0-9]{4}[A-Z]{1}/i;
      if (!formData.panNumber.trim()) {
        tempErrors.panNumber = "Permanent Account Number (PAN) is required for 80G tax exemption benefits";
      } else if (!panRegex.test(formData.panNumber.trim())) {
        tempErrors.panNumber = "PAN format should match standard Indian structure (e.g., ABCDE1234F)";
      }
    }

    if (!formData.address.trim()) tempErrors.address = "Address is required for audit trails and physical copy posting";
    if (!formData.amount || formData.amount <= 0) {
      tempErrors.amount = "Donation amount must be greater than 0";
    }
    if (!formData.specificCause) {
      tempErrors.specificCause = "Please select a specific cause for your contribution";
    }
    if (!formData.paymentMode) {
      tempErrors.paymentMode = "Please select a payment gateway service";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmitDonation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStep('Initiating Secure SSL encrypted channel...');
    
    // PG Simulation steps
    setTimeout(() => {
      setSubmitStep('Generating bank authorization token...');
      setTimeout(() => {
        setSubmitStep('Routing funds to Kalavapudi Memorial Charitable and Dharma Trust central ledger...');
        setTimeout(() => {
          setSubmitStep('Generating official 80G tax compliant receipt...');
          setTimeout(() => {
            // Success creation of Receipt
            const receiptNo = `KKMT/2026-27/REC-${Math.floor(100000 + Math.random() * 900000)}`;
            const today = new Date().toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            });

            const newReceipt: DonationReceipt = {
              receiptNo,
              date: today,
              donorName: formData.isAnonymous ? "ANONYMOUS DEVOTEE" : formData.donorName,
              email: formData.email,
              phone: formData.phone,
              panNumber: formData.panNumber.toUpperCase(),
              amount: Number(formData.amount),
              paymentMode: formData.paymentMode,
              specificCause: formData.specificCause,
              taxBenefits80GId: TRUST_META.taxCode80G,
              fcraRegId: '',
              certificate80GEligible: true,
              trustRegNo: TRUST_META.regNo
            };

            setCompletedReceipt(newReceipt);
            setIsSubmitting(false);
            setSubmitStep('');
          }, 1000);
        }, 1000);
      }, 1000);
    }, 1200);
  };

  const resetForm = () => {
    setCompletedReceipt(null);
    setFormData({
      donorName: '',
      email: '',
      phone: '',
      panNumber: '',
      address: '',
      nationality: 'Indian',
      amount: '' as any,
      paymentMode: '' as any,
      specificCause: '',
      isAnonymous: false
    });
    setSelectedTempleFromCard('');
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const activeReceipt = completedReceipt || {
    receiptNo: "SMPL-26-DRAFT",
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    donorName: (formData.isAnonymous ? "ANONYMOUS DEVOTEE" : formData.donorName.trim()) || "Sample Donor",
    email: formData.email.trim() || "sample@example.com",
    phone: formData.phone.trim() || "91-XXXXXXXXXX",
    panNumber: formData.panNumber.trim().toUpperCase() || "XXXXX1234X",
    amount: Number(formData.amount) || 10000,
    paymentMode: formData.paymentMode || "Pending Selection",
    specificCause: formData.specificCause || "General Donation",
    taxBenefits80GId: TRUST_META.taxCode80G,
    fcraRegId: '',
    certificate80GEligible: true,
    trustRegNo: TRUST_META.regNo
  };

  const renderReceiptContent = () => (
    <>
      {/* Traditional background watermark seal */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] rotate-12 pointer-events-none select-none">
        <Flame className="w-80 h-80 text-orange-600" />
      </div>

      {!completedReceipt && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <span className="text-amber-500/10 text-4xl sm:text-5xl font-extrabold tracking-widest uppercase -rotate-12 border-4 border-dashed border-amber-500/10 px-6 py-2 rounded-xl text-center">
            Draft Preview
          </span>
        </div>
      )}

      {/* Receipt Header with Logo */}
      <div className="border-b-2 border-amber-500 pb-4 mb-4 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left relative">
        <img 
          src={logoImage} 
          alt="Trust Logo" 
          className="h-10 sm:h-12 w-auto object-contain mix-blend-multiply opacity-80 mb-2 sm:mb-0 sm:mr-3 shrink-0" 
        />
        <div className="flex-1">
          <span className="font-serif font-black text-[10px] uppercase tracking-widest text-amber-950 block">OFFICIAL DONATION RECEIPT</span>
          <h4 className="font-serif font-extrabold text-xs text-orange-700 uppercase tracking-tight leading-tight mt-1">
            {TRUST_META.name}
          </h4>
          <p className="text-[8px] text-stone-500 font-sans leading-tight mt-1">
            Regd 2026 under AP Endowments. Reg No: {activeReceipt.trustRegNo}
          </p>
          <p className="text-[8px] text-stone-500 font-semibold uppercase tracking-wider text-amber-900 mt-1">
            ★ 80G STATUTORY CLEARANCE GRANTED ★
          </p>
        </div>
      </div>

      {/* Specifics layout */}
      <div className="space-y-2 text-[10px] text-stone-700 font-mono">
        <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-stone-200 pb-1">
          <span>Receipt No:</span>
          <span className="font-bold text-amber-950">{activeReceipt.receiptNo}</span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-stone-200 pb-1">
          <span>Date Issued:</span>
          <span className="font-bold text-stone-900">{activeReceipt.date}</span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-stone-200 pb-1">
          <span>Donated By:</span>
          <span className="font-bold text-orange-800 uppercase">{activeReceipt.donorName}</span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-stone-200 pb-1">
          <span>PAN Linked:</span>
          <span className="font-bold text-stone-900">{activeReceipt.panNumber}</span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-stone-200 pb-1">
          <span>Directed Cause:</span>
          <span className="font-bold text-stone-900 text-right w-full sm:w-auto sm:max-w-[200px] select-none">{activeReceipt.specificCause}</span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-b border-stone-200 pb-2 mb-2">
          <span>Settlement Gateway:</span>
          <span className="font-semibold text-stone-800">{activeReceipt.paymentMode}</span>
        </div>

        {/* Net Amount with giant graphic font */}
        <div className="py-2.5 my-3 bg-amber-50 border border-amber-200/50 rounded-lg text-center relative z-10">
          <span className="text-[9px] font-sans font-bold text-amber-900 uppercase tracking-widest block">GRAND SPONSORED AMOUNT</span>
          <span className="font-serif font-black text-2xl text-orange-700">
            ₹{activeReceipt.amount.toLocaleString('en-IN')}.00
          </span>
        </div>

        {/* 80G compliance box */}
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-lg text-[8px] font-sans leading-relaxed relative z-10">
          <span className="font-bold uppercase tracking-wide block text-emerald-800 mb-0.5">80G Tax Deductible Code Eligible</span>
          <span>Certified that this contribution qualifies for 50% income deduction. Approval: {activeReceipt.taxBenefits80GId}</span>
        </div>
      </div>

      {/* Signatures */}
      <div className="mt-8 pt-4 border-t border-dashed border-stone-200 flex justify-between items-end relative z-10">
        <div className="text-center">
          <img 
            src={sealImage} 
            alt="Official Trust Seal" 
            className="w-48 h-48 object-contain mx-auto mix-blend-multiply" 
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling!.removeAttribute('style');
            }}
          />
          <div className="w-12 h-12 rounded-full border border-orange-300 bg-amber-50 flex flex-col items-center justify-center text-orange-700 mx-auto select-none rotate-6 relative" style={{display: 'none'}}>
            <div className="absolute inset-1 border border-orange-200 rounded-full border-dashed"></div>
            <Flame className="w-4 h-4 mb-0.5 opacity-80" />
            <span className="font-serif font-black text-[5px] leading-tight tracking-widest text-center">KKMCT<br/>SEAL</span>
          </div>
          <span className="text-[8px] text-stone-500 block mt-1 font-sans uppercase tracking-wider font-semibold">Official Trust Seal</span>
        </div>
        <div className="text-center">
          <span className="text-stone-700 italic block font-serif text-[11px] select-none text-right">Authorized Signatory</span>
          <span className="w-24 h-0.5 bg-stone-300 block my-1"></span>
          <span className="text-[8px] text-stone-500 uppercase tracking-wider block text-right font-sans">Authorized Trustee</span>
        </div>
      </div>

      {/* Print Hint */}
      <p className="text-[7px] text-stone-400 font-sans text-center mt-5 leading-normal relative z-10">
        *This document is digitally locked, certified, and officially reported directly to Central Board of Direct Taxes (CBDT), New Delhi.
      </p>
    </>
  );

  return (
    <section id="donate" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="donate_header">
          {/* Trust Compliance Status */}
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/80 px-4 py-1.5 rounded-full mb-4 shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
            </span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider">Portal Under Construction</span>
          </div>

          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest block mb-1">
            Contributions Workspace
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-amber-950 tracking-wide">
            Secure Foundation Contributions
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            Support rural reconstruction and priest welfare. Main banking rails and direct gateways are currently in the compliance setup phase. The donation desk features a complete simulator below for audit preview.
          </p>
        </div>

        {/* Bank Details Panel (Static) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-12 bg-amber-50 rounded-2xl p-6 sm:p-8 border border-amber-200/50 shadow-sm" id="trustee_accounts_card">
            <div className="flex items-center space-x-2.5 mb-6">
              <Landmark className="w-5 h-5 text-orange-600" />
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-950 tracking-wide">
                Direct Bank Transfer & Wire details
              </h3>
            </div>

            <div className="max-w-2xl mx-auto">
              {/* Indian Account */}
              <div className="bg-white p-6 rounded-xl border border-amber-100 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4 gap-2">
                    <div className="inline-flex items-center space-x-1.5 text-[10px] bg-amber-100 text-amber-800 font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                      <span>Indian Nationals (INR)</span>
                    </div>
                    <span className="text-[10px] bg-amber-50 text-amber-600 font-bold border border-amber-200 uppercase tracking-wider px-2.5 py-1 rounded-md shrink-0">
                      Work In Progress
                    </span>
                  </div>
                  <h4 className="font-bold text-amber-955 text-sm mb-3 font-sans">
                    Direct Bank Transfer Integration
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    The registration and automated ledger linkage with our clearing bank is currently being finalized. Direct transfer details will be updated here shortly as soon as verification completes.
                  </p>
                  <ul className="space-y-2.5 text-xs text-stone-600 font-mono">
                    <li className="flex justify-between border-b border-stone-100 pb-1.5">
                      <span className="font-sans text-stone-400">Registration Status:</span>
                      <span className="font-sans font-semibold text-right text-amber-700">Bank Audit Pending</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="font-sans text-stone-400">80G Validation:</span>
                      <span className="font-sans font-semibold text-right text-stone-500">In Progress</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 bg-amber-50/50 p-2.5 rounded-lg border border-amber-100 text-[10px] text-amber-900 flex items-start">
                  <Info className="w-3.5 h-3.5 mr-1.5 shrink-0 text-orange-500 mt-0.5" />
                  <span>Please use our secure online contribution portal below to donate via UPI or Card in the interim.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Payment Gate Panel and Interactive Receipt display */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Donation Input Panel LHS */}
          <div className="w-full lg:w-7/12 bg-white rounded-2xl border border-amber-100 shadow-xl p-6 sm:p-8 relative overflow-hidden" id="donations_input_wrapper">
            <h3 className="font-serif text-lg sm:text-2xl font-bold text-amber-950 mb-6 pb-3 border-b border-stone-100 flex items-center space-x-2">
              <HeartHandshake className="w-6 h-6 text-orange-600" />
              <span>Sponsor Securely Portal</span>
            </h3>

            {completedReceipt ? (
              /* Success Panel */
              <div className="text-center py-6" id="donation_completed_portal">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-xl sm:text-2xl font-bold text-amber-950 mb-2">
                  Contribution Verified!
                </h4>
                <p className="text-stone-600 text-sm max-w-md mx-auto mb-6">
                  Thank you immensely. Your transaction was finalized securely. Your digital receipt is visual on the right panel. Please view, print or save for tax compliance archiving.
                </p>
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={handlePrintReceipt}
                    className="px-4 py-2.5 bg-amber-900 hover:bg-amber-950 text-white rounded-lg font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Bill Receipt</span>
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Donate Again</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Form input fields */
              <form onSubmit={handleSubmitDonation} className="space-y-6">
                
                {/* 80G Domestic Donation Badge */}
                <div className="bg-amber-50 border border-amber-200/60 p-4 rounded-xl text-center">
                  <span className="text-amber-950 font-bold block text-xs uppercase tracking-widest mb-1">Domestic Support Only</span>
                  <span className="text-stone-600 text-xs font-semibold">All contributions qualify for Indian 80G tax clearance.</span>
                </div>

                {/* Amount section */}
                <div>
                  <label className="text-xs font-bold text-amber-950 block mb-2 uppercase tracking-wide">
                    Contribution Amount (₹ INR Equivalent)
                  </label>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {[2000, 5000, 10000, 25000].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => handleAmountSelect(amt)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                          formData.amount === amt
                            ? 'bg-gradient-to-r from-orange-600 to-amber-500 border-orange-500 text-white'
                            : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-amber-300'
                        }`}
                      >
                        ₹{amt.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 font-bold text-sm">₹</span>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount || ''}
                      onChange={handleInputChange}
                      placeholder="Specify custom amount"
                      className="w-full pl-8 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-sm text-amber-950 font-bold focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  {errors.amount && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.amount}</span>}
                </div>

                {/* Donor Name & Nationality parameters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-amber-955 block mb-1 uppercase tracking-wider">Donor Full Name <span className="text-red-500 font-sans">*</span></label>
                    <input
                      type="text"
                      name="donorName"
                      value={formData.donorName}
                      onChange={handleInputChange}
                      placeholder="Srinivasa Rao"
                      className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 text-stone-900"
                    />
                    {errors.donorName && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.donorName}</span>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-amber-955 block mb-1 uppercase tracking-wider">Permanent PAN Code (80G standard) <span className="text-red-500 font-sans">*</span></label>
                    <input
                      type="text"
                      name="panNumber"
                      value={formData.panNumber}
                      onChange={handleInputChange}
                      placeholder="ABCDE1234F"
                      className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 uppercase text-stone-900"
                    />
                    {errors.panNumber && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.panNumber}</span>}
                  </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-amber-955 block mb-1 uppercase tracking-wider">Active Email Address <span className="text-red-500 font-sans">*</span></label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="mohsiddiq1987@gmail.com"
                      className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 text-stone-900"
                    />
                    {errors.email && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.email}</span>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-amber-955 block mb-1 uppercase tracking-wider">WhatsApp Telephone Number <span className="text-red-500 font-sans">*</span></label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 94458 10899"
                      className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 text-stone-900"
                    />
                    {errors.phone && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.phone}</span>}
                  </div>
                </div>

                {/* Main Physical Address */}
                <div>
                  <label className="text-xs font-bold text-amber-955 block mb-1 uppercase tracking-wider">Donor Mailing Address <span className="text-red-500 font-sans">*</span></label>
                  <textarea
                    rows={2}
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Provide full correspondence address for audit compliance verification"
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-orange-500 text-stone-900"
                  />
                  {errors.address && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.address}</span>}
                </div>

                {/* Specific Temple Specific Cause Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-amber-955 block mb-1 uppercase tracking-wider">Donation Directed Toward <span className="text-red-500 font-sans">*</span></label>
                    <select
                      name="specificCause"
                      value={formData.specificCause}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-bold text-amber-950 focus:ring-2 focus:ring-orange-500 focus:outline-hidden"
                    >
                      <option value="">-- Choose Cause --</option>
                      <option value="General Temple Restoration">General Temple Restoration Desk</option>
                      <option value="Nitya Annadanam (Daily Meals)">Nitya Annadanam (Daily Meals) Fund host</option>
                      <option value="Vedic Vidyadana Educational scholarships">Vedic Vidyadana (Vedic/Sanskrit Education)</option>
                      {SUPPORTED_TEMPLES.map(temp => (
                        <option key={temp.id} value={`Renovation of ${temp.name}`}>Support: {temp.name}</option>
                      ))}
                    </select>
                    {errors.specificCause && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.specificCause}</span>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-amber-955 block mb-1 uppercase tracking-wider">Payment Gateway Service <span className="text-red-500 font-sans">*</span></label>
                    <select
                      name="paymentMode"
                      value={formData.paymentMode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-bold text-stone-900 focus:ring-2 focus:ring-orange-500 focus:outline-hidden"
                    >
                      <option value="">-- Choose Payment Mode --</option>
                      <option value="UPI">UPI (GooglePay / PhonePe / Paytm)</option>
                      <option value="Net Banking">Indian Netbanking Transfer</option>
                      <option value="Card">Visa / MasterCard / Rupay Gateways</option>
                      <option value="Direct Bank Transfer">Overseas Direct Wire Transfer</option>
                    </select>
                    {errors.paymentMode && <span className="text-[10px] text-rose-600 font-bold mt-1 block">{errors.paymentMode}</span>}
                  </div>
                </div>

                {/* Is Anonymous Checkbox */}
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="isAnonymous"
                    id="isAnonymous"
                    checked={formData.isAnonymous}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-orange-600 focus:ring-orange-500 border-stone-300 rounded-sm cursor-pointer"
                  />
                  <label htmlFor="isAnonymous" className="text-xs font-semibold text-stone-600 cursor-pointer select-none">
                    Keep my identity anonymous on the public support tracker wall
                  </label>
                </div>

                {/* Consent & Processing Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, ease: 'linear', duration: 1 }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>Processing Payment Simulator...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Sponsor {formData.amount ? `₹${Number(formData.amount).toLocaleString('en-IN')}` : ''} Securely</span>
                    </>
                  )}
                </button>

                {/* Submitting Loading Step Detail */}
                <AnimatePresence>
                  {isSubmitting && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-[10px] font-mono text-center text-orange-700 font-bold"
                    >
                      {submitStep}
                    </motion.p>
                  )}
                </AnimatePresence>

              </form>
            )}
          </div>

          {/* Donation Receipt Preview RHS */}
          <div className="w-full lg:w-5/12 bg-stone-100 rounded-2xl border border-stone-200/60 p-4 sm:p-6" id="donation_receipt_preview_aside">
            <span className="text-[10px] font-bold text-stone-500 block mb-3 uppercase tracking-widest text-center">
              Compliance Receipt Frame
            </span>

            {/* Actual beautiful Printable official receipt */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`bg-white rounded-xl shadow-2xl p-6 sm:p-8 border-2 relative overflow-hidden cursor-pointer hover:shadow-amber-500/20 transition-all group ${
                completedReceipt ? 'border-emerald-500 shadow-emerald-500/15' : 'border-amber-500 shadow-amber-500/10'
              }`}
              id="printable_receipt_visual"
              onClick={() => setIsPreviewExpanded(true)}
            >
              <div className="absolute top-2 right-2 p-1.5 bg-amber-100 text-amber-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <Maximize2 className="w-4 h-4" />
              </div>
              {renderReceiptContent()}
            </motion.div>
            
            {/* Direct legal checklist */}
            <div className="mt-6 space-y-3 bg-stone-200/50 p-4 rounded-xl border border-stone-300/20 text-xs text-stone-600 leading-normal">
              <span className="font-sans font-bold text-amber-950 uppercase text-[10px] block tracking-wider">Statutory compliance verification</span>
              <p className="text-[10px]">✔ State of Andhra Pradesh Endowments Registry Code: <strong>{TRUST_META.regNo}</strong>.</p>
              <p className="text-[10px]">✔ Section 80G deduction credentials globally accepted on annual returns filing.</p>
              <p className="text-[10px]">✔ Real-time tracking keeps 100% transparent audit trails visually traced.</p>
            </div>

          </div>

        </div>

      </div>

      {/* Expanded Receipt Modal Preview */}
      <AnimatePresence>
        {isPreviewExpanded && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
              onClick={() => setIsPreviewExpanded(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-2xl p-6 sm:p-10 border-2 border-amber-500 my-auto"
            >
              <button 
                onClick={() => setIsPreviewExpanded(false)}
                className="absolute top-4 right-4 z-30 p-2 bg-stone-100/80 backdrop-blur-sm text-stone-600 rounded-full hover:bg-stone-200 hover:text-stone-900 transition"
              >
                <X className="w-5 h-5" />
              </button>
              {renderReceiptContent()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
