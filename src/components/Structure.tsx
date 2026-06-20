import React, { useState } from 'react';
import { Home, Info, Landmark, Image as ImageIcon, HeartHandshake, PhoneCall, HelpCircle, ArrowDown, ChevronRight, FileText, Printer, Download, Eye, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import flowchartImage from '../assets/images/website_structure_flowchart_1780899138328.png';

export default function Structure() {
  const [activeTab, setActiveTab] = useState<'interactive' | 'poster'>('interactive');
  const [zoomScale, setZoomScale] = useState<number>(1);

  const middleNodes = [
    {
      id: 'about',
      title: 'About Us',
      color: 'border-sky-300 bg-sky-50 text-sky-950 shadow-sky-100/50 hover:bg-sky-100/80',
      headerBg: 'bg-gradient-to-r from-sky-600 to-cyan-500',
      icon: Info,
      bullets: ['Vision & Mission', 'Founder Bio'],
    },
    {
      id: 'temples',
      title: 'Temples',
      color: 'border-emerald-300 bg-emerald-50 text-emerald-950 shadow-emerald-100/50 hover:bg-emerald-100/80',
      headerBg: 'bg-gradient-to-r from-emerald-600 to-teal-500',
      icon: Landmark,
      bullets: ['Temple Info', 'Under Construction'],
    },
    {
      id: 'gallery',
      title: 'Gallery',
      color: 'border-purple-300 bg-purple-50 text-purple-950 shadow-purple-100/50 hover:bg-purple-100/80',
      headerBg: 'bg-gradient-to-r from-purple-600 to-indigo-500',
      icon: ImageIcon,
      bullets: ['Temple Photos', 'Under Construction'],
    },
    {
      id: 'donations',
      title: 'Donations',
      color: 'border-orange-300 bg-orange-50 text-orange-950 shadow-orange-100/50 hover:bg-orange-100/80',
      headerBg: 'bg-gradient-to-r from-orange-600 to-amber-500',
      icon: HeartHandshake,
      bullets: ['80G Compliant', 'Donate Now', 'Bank Details'],
    },
    {
      id: 'contact',
      title: 'Contact',
      color: 'border-teal-300 bg-teal-50 text-teal-950 shadow-teal-100/50 hover:bg-teal-100/80',
      headerBg: 'bg-gradient-to-r from-teal-600 to-emerald-500',
      icon: PhoneCall,
      bullets: ['Call & Email', 'Inquiry Form', 'Location Map'],
    },
  ];

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Kalavapudi Trust Website Structure Infographic</title>
            <style>
              body {
                margin: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                background-color: #f7f7f7;
                font-family: serif;
              }
              img {
                max-width: 100%;
                max-height: 100vh;
                object-fit: contain;
                box-shadow: 0 4px 20px rgba(0,0,0,0.15);
              }
            </style>
          </head>
          <body onload="window.print()">
            <img src="${flowchartImage}" alt="Website Structure Flowchart" />
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="structure_section_wrap">
      {/* Ornate Header Panel */}
      <div className="text-center mb-10 relative">
        <div className="absolute inset-0 flex items-center justify-center -z-10 blur-3xl opacity-20">
          <div className="w-80 h-32 bg-amber-500 rounded-full" />
        </div>
        
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-amber-950 tracking-tight leading-tight glow-title relative mb-4">
          Kalavapudi Krishnamacharyulu Memorial & Charitable Trust
        </h1>
        
        <div className="inline-block bg-amber-900 border border-amber-700/60 shadow-lg rounded-xl px-8 py-2.5 max-w-xl mx-auto">
          <span className="font-sans font-extrabold text-white text-sm sm:text-base tracking-widest uppercase block">
            WEBSITE STRUCTURE
          </span>
        </div>
      </div>

      {/* Tabs to switch viewpoints */}
      <div className="flex justify-center mb-8 border-b border-amber-200 p-1 max-w-md mx-auto bg-amber-50/50 backdrop-blur-md rounded-2xl border">
        <button
          onClick={() => setActiveTab('interactive')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${
            activeTab === 'interactive'
              ? 'bg-gradient-to-r from-amber-800 to-amber-950 text-white shadow-md'
              : 'text-amber-950 hover:text-amber-800 hover:bg-amber-100/30'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Interactive Diagram</span>
        </button>
        <button
          onClick={() => setActiveTab('poster')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${
            activeTab === 'poster'
              ? 'bg-gradient-to-r from-amber-800 to-amber-950 text-white shadow-md'
              : 'text-amber-950 hover:text-amber-800 hover:bg-amber-100/30'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Infographic Poster</span>
        </button>
      </div>

      {/* Main Viewport Content block */}
      <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-amber-100 shadow-xl overflow-hidden p-6 sm:p-10 relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

        {activeTab === 'interactive' ? (
          /* High Fidelity Interactive Diagram */
          <div className="flex flex-col items-center py-6" id="interactive_flowmap_tree">
            {/* Top Node: Home */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative z-10 w-full max-w-sm"
              id="node_home_parent"
            >
              <div className="bg-gradient-to-tr from-orange-600 to-amber-500 rounded-2xl p-0.5 shadow-lg shadow-orange-100 hover:shadow-xl hover:shadow-orange-200/60 transition-all duration-300">
                <div className="bg-white rounded-2xl p-5 text-center flex flex-col items-center border border-orange-50/50">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-md mb-2.5">
                    <Home className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-extrabold text-xl text-amber-950 tracking-wide uppercase">
                    Home Section
                  </h3>
                  <div className="h-1 w-12 bg-orange-500/80 rounded-full mt-2" />
                  <p className="text-xs text-stone-500 mt-2 font-medium">
                    Integrated Hero banner, visual intro slides, live language translator.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Downward connector to Middle Row */}
            <div className="flex flex-col items-center my-6 z-0 pointer-events-none w-full">
              <div className="w-0.5 h-10 bg-gradient-to-b from-orange-500 to-amber-400" />
              <div className="w-full max-w-5xl h-0.5 bg-gradient-to-r from-sky-400 via-orange-400 to-teal-400 rounded-full hidden lg:block" />
              <div className="flex justify-between w-full max-w-5xl px-12 hidden lg:flex">
                {[1, 2, 3, 4, 5].map((idx) => (
                  <div key={idx} className="w-0.5 h-6 bg-gradient-to-b from-amber-400 to-stone-300" />
                ))}
              </div>
            </div>

            {/* Middle Row Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-4 w-full relative z-10" id="nodes_row_middle">
              {middleNodes.map((node, index) => {
                const NodeIcon = node.icon;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.08 }}
                    className={`rounded-2xl border p-5 shadow-lg flex flex-col justify-between transition-all duration-300 ${node.color}`}
                    id={`infographic_node_${node.id}`}
                  >
                    <div>
                      <div className={`w-10 h-10 rounded-xl ${node.headerBg} flex items-center justify-center text-white shadow-md mb-4`}>
                        <NodeIcon className="w-5 h-5" />
                      </div>
                      <h4 className="font-sans font-black text-base tracking-wide uppercase border-b pb-2 mb-3 border-stone-200">
                        {node.title}
                      </h4>
                      <ul className="space-y-2">
                        {node.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs font-semibold">
                            <ChevronRight className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-70" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Downward connectors from middle to footer */}
            <div className="flex flex-col items-center my-6 z-0 pointer-events-none w-full">
              <div className="flex justify-between w-full max-w-5xl px-12 hidden lg:flex">
                {[1, 2, 3, 4, 5].map((idx) => (
                  <div key={idx} className="w-0.5 h-6 bg-gradient-to-b from-stone-300 to-amber-700" />
                ))}
              </div>
              <div className="w-full max-w-5xl h-0.5 bg-gradient-to-r from-sky-400 via-orange-400 to-teal-400 rounded-full hidden lg:block" />
              <div className="w-0.5 h-10 bg-gradient-to-b from-amber-700 to-amber-900" />
            </div>

            {/* Bottom Node: Footer */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="relative z-10 w-full max-w-lg"
              id="node_footer_parent"
            >
              <div className="bg-gradient-to-tr from-amber-950 to-amber-900 rounded-2xl p-0.5 shadow-lg shadow-amber-900/10 hover:shadow-xl hover:shadow-amber-900/20 transition-all duration-300">
                <div className="bg-amber-950 text-amber-50 rounded-2xl p-6 text-center flex flex-col items-center">
                  <div className="text-amber-400 text-xs font-bold tracking-widest uppercase border border-amber-800 bg-amber-900/40 px-3.5 py-1.5 rounded-full mb-3.5">
                    Footer Component
                  </div>
                  <h3 className="font-serif font-extrabold text-xl tracking-wide uppercase text-amber-200">
                    Shared Base Ground
                  </h3>
                  
                  <div className="h-0.5 w-16 bg-amber-500/50 rounded-full my-3" />
                  
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-left max-w-sm mt-2 text-xs font-medium text-amber-200/80">
                    <div className="flex items-center gap-2">• 80G Info</div>
                    <div className="flex items-center gap-2">• Social Media Links</div>
                    <div className="flex items-center gap-2">• Copyright Notice</div>
                    <div className="flex items-center gap-2">• Trust Legal Name</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          /* High Resolution Poster Viewer with Zoom/Print controls */
          <div className="flex flex-col items-center" id="poster_view_panel">
            {/* Control panel buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-6 py-3 px-4 bg-amber-50 border border-amber-200 rounded-2xl w-full max-w-lg shadow-inner">
              <button
                onClick={() => setZoomScale(prev => Math.min(prev + 0.2, 2))}
                className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-white hover:bg-amber-100 text-amber-950 font-bold text-xs border border-amber-200 shadow-sm flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4 text-amber-800" />
                <span className="hidden sm:inline">Zoom In</span>
              </button>
              <button
                onClick={() => setZoomScale(prev => Math.max(prev - 0.2, 0.6))}
                className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-white hover:bg-amber-100 text-amber-950 font-bold text-xs border border-amber-200 shadow-sm flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4 text-amber-800" />
                <span className="hidden sm:inline">Zoom Out</span>
              </button>
              <button
                onClick={() => setZoomScale(1)}
                className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-white hover:bg-amber-100 text-amber-950 font-bold text-xs border border-amber-200 shadow-sm flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Reset Zoom"
              >
                <Maximize2 className="w-4 h-4 text-amber-800" />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <span className="h-5 w-px bg-amber-200 hidden sm:inline" />
              <button
                onClick={handlePrint}
                className="p-2 sm:px-4 sm:py-1.5 rounded-xl bg-amber-900 hover:bg-amber-950 text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Print Flowchart"
              >
                <Printer className="w-4 h-4 text-amber-300" />
                <span>Print Poster</span>
              </button>
              <a
                href={flowchartImage}
                download="Kalavapudi_Trust_Website_Structure.png"
                className="p-2 sm:px-4 sm:py-1.5 rounded-xl bg-amber-900 hover:bg-amber-950 text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Download Infographic Layout"
                id="btn_download_flowchart"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Download</span>
              </a>
            </div>

            {/* Poster view image frame */}
            <div className="w-full border-4 border-amber-950 rounded-2xl shadow-2xl overflow-hidden bg-amber-950/20 max-w-4xl relative min-h-[400px] flex justify-center items-center">
              <div className="overflow-auto max-w-full max-h-[85vh] w-full flex justify-center items-center p-4">
                <motion.img
                  src={flowchartImage}
                  alt="High Resolution Poster Map - Website Structure Flowchart"
                  className="max-w-full h-auto rounded-lg mx-auto origin-center"
                  style={{ scale: zoomScale }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  referrerPolicy="no-referrer"
                  id="infographic_poster_src_node"
                />
              </div>
            </div>
            
            <p className="text-xs text-stone-500 font-semibold mt-4 text-center max-w-xl">
              This high-resolution, design-concept infographic is styled with golden accents, maroon banners, and an Indian temple sunset theme. It can be downloaded and used as a structure outline or reference.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
