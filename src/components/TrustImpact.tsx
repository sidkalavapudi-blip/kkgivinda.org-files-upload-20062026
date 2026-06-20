/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Landmark, 
  Heart, 
  BookOpen, 
  Users, 
  Sparkles, 
  Calendar,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  FlameKindling
} from 'lucide-react';
import { motion } from 'motion/react';

// Structured historical impact data
interface AnnualImpact {
  year: string;
  templesRestored: number;
  priestsSupported: number;
  mealsServed: number;
  manuscriptsDigitized: number;
  totalFundsAllocated: number; // in thousands of INR
}

const IMPACT_DATA: AnnualImpact[] = [
  {
    year: '2021',
    templesRestored: 2,
    priestsSupported: 15,
    mealsServed: 1200,
    manuscriptsDigitized: 10,
    totalFundsAllocated: 250,
  },
  {
    year: '2022',
    templesRestored: 5,
    priestsSupported: 35,
    mealsServed: 2400,
    manuscriptsDigitized: 25,
    totalFundsAllocated: 580,
  },
  {
    year: '2023',
    templesRestored: 11,
    priestsSupported: 60,
    mealsServed: 4500,
    manuscriptsDigitized: 55,
    totalFundsAllocated: 1100,
  },
  {
    year: '2024',
    templesRestored: 18,
    priestsSupported: 95,
    mealsServed: 7200,
    manuscriptsDigitized: 90,
    totalFundsAllocated: 1850,
  },
  {
    year: '2025',
    templesRestored: 24,
    priestsSupported: 140,
    mealsServed: 11000,
    manuscriptsDigitized: 135,
    totalFundsAllocated: 2800,
  },
  {
    year: '24-Projected',
    templesRestored: 32,
    priestsSupported: 200,
    mealsServed: 15000,
    manuscriptsDigitized: 180,
    totalFundsAllocated: 4200,
  }
];

// Welfare category distribution for Pie Chart
const CATEGORY_DATA = [
  { name: 'Temple Restoration Seva', value: 45, color: '#ea580c' }, // Orange 600
  { name: 'Priest Pensions & Welfare', value: 25, color: '#d97706' }, // Amber 600
  { name: 'Annadanam (Nutritional Feed)', value: 15, color: '#eab308' }, // Yellow 500
  { name: 'Palm-Leaf Digitization', value: 15, color: '#059669' } // Emerald 600
];

export default function TrustImpact() {
  const [activeTab, setActiveTab] = useState<'cumulative' | 'welfare' | 'allocation'>('cumulative');

  // Custom polished Tooltip component for Recharts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-amber-950 text-amber-50 p-4 rounded-xl border border-amber-500/20 shadow-2xl backdrop-blur-md">
          <p className="font-serif font-bold text-xs uppercase tracking-widest text-amber-300 border-b border-amber-500/20 pb-1.5 mb-2 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-orange-500" />
            Year {label}
          </p>
          <div className="space-y-1 text-xs">
            {payload.map((item: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between gap-6 py-0.5">
                <span className="text-stone-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-mono font-extrabold text-[13px] text-white">
                  {item.value.toLocaleString()}
                  {item.unit || ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="trust_impact_analytics" className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/10 via-white to-amber-50/25 border-y border-amber-500/10 rounded-3xl mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mb-12">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4 border border-amber-300/60 shadow-xs">
            <FlameKindling className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
            <span>Divine Legacies Sustained &bull; Transparent Seva</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-amber-950 tracking-wide mb-4 leading-tight">
            Our Measurable Trust Impact
          </h2>
          
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Honouring late Prof. Kalavapudi Krishnamacharyulu's memory through rigorous execution. We map donor support directly to rural temples and verified ancestral priest families, tracked across our audited timeline.
          </p>
        </div>

        {/* Quick Stat Counter Badges (Bento Style Grid) */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          
          {/* Card 1 */}
          <div className="bg-white hover:bg-amber-50/35 border border-amber-200/50 p-5 rounded-2xl shadow-xs transition-all flex flex-col justify-between group">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 rounded-xl bg-orange-50 text-orange-600 border border-orange-100">
                <Landmark className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-200/50 px-2 py-0.5 rounded-md">
                +33% YOY
              </span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-serif font-black text-amber-950 block mb-1">
                24+
              </span>
              <span className="text-xs sm:text-sm font-semibold text-stone-700 block mb-0.5 leading-snug">
                Temples Rebuilt
              </span>
              <span className="text-[10px] text-stone-500 leading-normal block">
                Sustained daily rituals (Dhupa Deepa) in rural Visakhapatnam.
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white hover:bg-amber-50/35 border border-amber-200/50 p-5 rounded-2xl shadow-xs transition-all flex flex-col justify-between group">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono font-extrabold text-amber-800 bg-amber-100 border border-amber-200/50 px-2 py-0.5 rounded-md">
                Active Seva
              </span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-serif font-black text-amber-950 block mb-1">
                140+
              </span>
              <span className="text-xs sm:text-sm font-semibold text-stone-700 block mb-0.5 leading-snug">
                Priests & Seniors Aided
              </span>
              <span className="text-[10px] text-stone-500 leading-normal block">
                Monthly medical allowances and dignified welfare payouts.
              </span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white hover:bg-amber-50/35 border border-amber-200/50 p-5 rounded-2xl shadow-xs transition-all flex flex-col justify-between group">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 rounded-xl bg-yellow-55/65 text-yellow-750 border border-yellow-105">
                <Heart className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-[10px] font-mono font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-200/50 px-2 py-0.5 rounded-md">
                11k+ Feed
              </span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-serif font-black text-amber-950 block mb-1">
                11,000+
              </span>
              <span className="text-xs sm:text-sm font-semibold text-stone-700 block mb-0.5 leading-snug">
                Annadanam Meals
              </span>
              <span className="text-[10px] text-stone-500 leading-normal block">
                Warm, pure satvik meals served to pilgrims and local elderly.
              </span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white hover:bg-amber-50/35 border border-amber-200/50 p-5 rounded-2xl shadow-xs transition-all flex flex-col justify-between group">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-110">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-200/50 px-2 py-0.5 rounded-md">
                Preserved
              </span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-serif font-black text-amber-950 block mb-1">
                135+
              </span>
              <span className="text-xs sm:text-sm font-semibold text-stone-700 block mb-0.5 leading-snug">
                Texts Digitized
              </span>
              <span className="text-[10px] text-stone-500 leading-normal block">
                Ancient high-res palm-leaf scans published for scholars.
              </span>
            </div>
          </div>

        </div>

        {/* Dynamic Analytics Visual Charts Block */}
        <div className="w-full bg-white rounded-3xl border-2 border-amber-200/50 p-6 md:p-8 lg:p-10 shadow-2xl">
          
          {/* Chart Header & Visual Controls Selector */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-amber-100 pb-6 mb-8 gap-4">
            <div>
              <h3 className="font-serif text-lg md:text-xl font-bold text-amber-950 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                Audited Historical Performance Dash
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Interactive real-time visualization showing multi-year milestones achieved through divine support.
              </p>
            </div>

            {/* Quick Chart View Select Buttons */}
            <div className="flex flex-wrap items-center bg-stone-100/80 p-1.5 rounded-xl border border-stone-200 self-start">
              
              <button
                onClick={() => setActiveTab('cumulative')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'cumulative'
                    ? 'bg-amber-950 text-white shadow-md'
                    : 'text-stone-600 hover:text-amber-950 hover:bg-stone-200/50'
                }`}
              >
                Temple Restorations
              </button>

              <button
                onClick={() => setActiveTab('welfare')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'welfare'
                    ? 'bg-amber-950 text-white shadow-md'
                    : 'text-stone-600 hover:text-amber-950 hover:bg-stone-200/50'
                }`}
              >
                Welfare Schemes
              </button>

              <button
                onClick={() => setActiveTab('allocation')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'allocation'
                    ? 'bg-amber-950 text-white shadow-md'
                    : 'text-stone-600 hover:text-amber-950 hover:bg-stone-200/50'
                }`}
              >
                Fund Distribution
              </button>

            </div>
          </div>

          {/* Active Chart Visual Render */}
          <div className="w-full min-h-[350px] flex items-center justify-center">
            
            {activeTab === 'cumulative' && (
              <div className="w-full flex flex-col gap-4">
                <div className="h-[360px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={IMPACT_DATA}
                      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="colorRestored" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ea580c" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#ea580c" stopOpacity={0.0}/>
                        </linearGradient>
                        <linearGradient id="colorDigitized" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#059669" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#059669" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                      <XAxis 
                        dataKey="year" 
                        stroke="#78350f" 
                        fontSize={11} 
                        fontWeight="bold"
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis 
                        stroke="#78350f" 
                        fontSize={11} 
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        verticalAlign="top" 
                        height={36} 
                        iconType="circle"
                        iconSize={8}
                        wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                      />
                      <Area 
                        type="monotone" 
                        name="Temples Actively Restored" 
                        dataKey="templesRestored" 
                        stroke="#ea580c" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorRestored)" 
                      />
                      <Area 
                        type="monotone" 
                        name="Manuscripts Digitized" 
                        dataKey="manuscriptsDigitized" 
                        stroke="#059669" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorDigitized)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-amber-50/50 border border-amber-200/50 p-4 rounded-2xl flex items-center justify-between gap-4 mt-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-700">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-amber-950 font-serif">Sustaining Ancient Heritage</h4>
                      <p className="text-[11px] text-stone-500 leading-relaxed mt-0.5">
                        Our primary goal is maintaining temples in and around rural Visakhapatnam to preserve ancient daily worship.
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-lg font-bold font-serif text-orange-700 block">32 Shrines</span>
                    <span className="text-[9px] text-stone-400 block uppercase font-bold tracking-widest mt-0.5">Projected for 2026</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'welfare' && (
              <div className="w-full flex flex-col gap-4">
                <div className="h-[360px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={IMPACT_DATA}
                      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                      <XAxis 
                        dataKey="year" 
                        stroke="#78350f" 
                        fontSize={11} 
                        fontWeight="bold"
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis 
                        stroke="#78350f" 
                        fontSize={11} 
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        verticalAlign="top" 
                        height={36} 
                        iconType="circle"
                        iconSize={8}
                        wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                      />
                      <Bar 
                        name="Archakas (Priests) Pensions" 
                        dataKey="priestsSupported" 
                        fill="#d97706" 
                        radius={[6, 6, 0, 0]} 
                      />
                      <Bar 
                        name="Daily Meals Served (x10)" 
                        dataKey="mealsServed" 
                        fill="#ea580c" 
                        radius={[6, 6, 0, 0]} 
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-amber-50/50 border border-amber-200/50 p-4 rounded-2xl flex items-center justify-between gap-4 mt-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-amber-950 font-serif">Community Welfare Assistance</h4>
                      <p className="text-[11px] text-stone-500 leading-relaxed mt-0.5">
                        Supporting senior citizens and rural temple archakas who face economic hardships.
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-lg font-bold font-serif text-amber-950 block">15,000 Meals</span>
                    <span className="text-[9px] text-stone-400 block uppercase font-bold tracking-widest mt-0.5">By Q4 2026</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'allocation' && (
              <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Left Area: Pie Chart */}
                <div className="md:col-span-7 h-[340px] w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={CATEGORY_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {CATEGORY_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: any) => [`${value}% of total allocations`, 'Proportion']} />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  {/* Inner Pie Chart Badge */}
                  <div className="absolute top-[49%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                    <span className="text-2xl font-serif font-black text-amber-950 block">100%</span>
                    <span className="text-[9px] font-bold text-stone-400 block tracking-widest uppercase">Audited Fund</span>
                  </div>
                </div>

                {/* Right Area: List description metrics */}
                <div className="md:col-span-5 flex flex-col gap-4">
                  <h4 className="text-sm font-bold font-serif text-amber-950 mb-1 border-b border-amber-100 pb-2">
                    Active Capital Commitments
                  </h4>
                  <div className="space-y-3.5">
                    {CATEGORY_DATA.map((val, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="w-3.5 h-3.5 rounded-md mt-0.5 shrink-0" style={{ backgroundColor: val.color }} />
                        <div className="flex-1">
                          <div className="flex justify-between items-center text-xs font-semibold text-stone-800">
                            <span>{val.name}</span>
                            <span className="font-mono font-extrabold text-orange-700">{val.value}%</span>
                          </div>
                          <p className="text-[10px] text-stone-500 leading-normal mt-0.5">
                            {idx === 0 && "Structural refurbishments, local brick-and-mortar reconstructions, and sanitation systems."}
                            {idx === 1 && "Direct monthly living allowances and basic medical backup funds for priests."}
                            {idx === 2 && "Supplying clean grains, visual meals in temple halls, and grocery packages."}
                            {idx === 3 && "Collecting, standard vacuum cleaning, high-speed photography cataloging."}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Secure Audit Certificate Verification Tag */}
          <div className="mt-8 border-t border-amber-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-emerald-800 uppercase bg-emerald-500/8 border border-emerald-500/15 px-3.5 py-1.5 rounded-xl notranslate" translate="no">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verified Audited Accounts Year-By-Year Compliance</span>
            </div>
            
            <span className="text-[10px] font-mono text-stone-400 text-right leading-tight block">
              Direct verification or copies are provided securely to donors upon request via support desk.
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
