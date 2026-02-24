import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  Monitor, 
  Headphones, 
  Settings2, 
  ArrowRight, 
  VolumeX, 
  Volume2, 
  Activity, 
  Laptop, 
  Repeat, 
  Moon, 
  Sun, 
  Download, 
  Loader2, 
  Sliders, 
  Settings, 
  LayoutTemplate,
  AlertCircle,
  FileText
} from 'lucide-react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [mainTab, setMainTab] = useState('outputs'); 
  const [activeOutput, setActiveOutput] = useState('ana3');
  const [activeInput, setActiveInput] = useState('in1');
  const [pdfError, setPdfError] = useState(null);

  // --- DATA MODELS ---
  const outputMixes = {
    ana3: {
      id: 'ana3', label: 'Analogue 3 OUT (Zoom)',
      hardware: [
        { id: 'in1', name: 'Mix In', port: 'Analogue 1', isMuted: true, level: 0 },
        { id: 'in2', name: 'AT 2020', port: 'Analogue 2', isMuted: false, level: 75 },
        { id: 'in3', name: 'SM57B', port: 'Analogue 3', isMuted: false, level: 75 },
        { id: 'in4', name: 'Default', port: 'Analogue 4', isMuted: true, level: 0 },
      ],
      software: [
        { id: 'pb12', name: 'Mac System', port: 'Playback 1-2', isMuted: true, level: 0 },
        { id: 'pb78', name: 'Spotify', port: 'Playback 7-8', isMuted: true, level: 0 },
      ]
    },
    ana4: {
      id: 'ana4', label: 'Analogue 4 OUT (Sample)',
      hardware: [
        { id: 'in1', name: 'Mix In', port: 'Analogue 1', isMuted: true, level: 0 },
        { id: 'in2', name: 'AT 2020', port: 'Analogue 2', isMuted: true, level: 0 },
        { id: 'in3', name: 'SM57B', port: 'Analogue 3', isMuted: true, level: 0 },
        { id: 'in4', name: 'Default', port: 'Analogue 4', isMuted: true, level: 0 },
      ],
      software: [
        { id: 'pb12', name: 'Mac System', port: 'Playback 1-2', isMuted: false, level: 80 },
        { id: 'pb78', name: 'Spotify', port: 'Playback 7-8', isMuted: true, level: 0 },
      ]
    },
    hp2: {
      id: 'hp2', label: 'Headphone 2 (Ken)',
      hardware: [
        { id: 'in1', name: 'Mix In', port: 'Analogue 1', isMuted: true, level: 0 },
        { id: 'in2', name: 'AT 2020', port: 'Analogue 2', isMuted: false, level: 80 },
        { id: 'in3', name: 'SM57B', port: 'Analogue 3', isMuted: false, level: 80 },
        { id: 'in4', name: 'Default', port: 'Analogue 4', isMuted: true, level: 0 },
      ],
      software: [
        { id: 'pb12', name: 'Mac System', port: 'Playback 1-2', isMuted: false, level: 70 },
        { id: 'pb78', name: 'Spotify', port: 'Playback 7-8', isMuted: false, level: 60 },
      ]
    }
  };

  const inputSettings = {
    in1: { id: 'in1', label: 'Mix In (Analogue 1)', type: 'combo', mode: 'LINE', air: false, pad: false, desc: "Receiving return from Output 3." },
    in2: { id: 'in2', label: 'AT 2020 (Analogue 2)', type: 'combo', mode: 'LINE', air: false, pad: false, desc: "Primary condenser mic." },
    in3: { id: 'in3', label: 'SM57B (Analogue 3)', type: 'xlr', mode: 'MIC', air: true, pad: false, desc: "Dynamic vocal mic." },
    in4: { id: 'in4', label: 'Default (Analogue 4)', type: 'xlr', mode: 'MIC', air: false, pad: false, desc: "Empty input." },
    in5: { id: 'in5', label: 'Rear Line (Analogue 5)', type: 'line', mode: 'LINE', air: null, pad: null, desc: "Receiving sample loop from Output 4." }
  };

  // --- PDF EXPORT ENGINE ---
  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    setPdfError(null);

    const performExport = () => {
      const element = document.getElementById('master-print-container');
      const opt = {
        margin: [0.4, 0.4],
        filename: 'Scarlett-18i8-Studio-Setup.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          backgroundColor: isDarkMode ? '#0a0a0a' : '#ffffff',
          logging: false 
        },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' },
        pagebreak: { mode: ['css', 'legacy'] }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(element).save().then(() => {
          setIsGeneratingPdf(false);
        }).catch(() => {
          setPdfError("Export Failed");
          setIsGeneratingPdf(false);
        });
      } else {
        setPdfError("PDF Lib Missing");
        setIsGeneratingPdf(false);
      }
    };

    if (!window.html2pdf) {
      const script = document.createElement('script');
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      script.onload = () => setTimeout(performExport, 1000);
      document.body.appendChild(script);
    } else {
      setTimeout(performExport, 1000);
    }
  };

  // --- UI SUB-COMPONENTS ---
  const Fader = ({ data }) => (
    <div className={`flex flex-col items-center p-3 rounded-lg border flex-shrink-0 w-24 ${isDarkMode ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'}`}>
      <span className="text-[9px] font-bold uppercase truncate mb-4">{data.name}</span>
      <div className={`h-32 w-1.5 rounded-full relative ${isDarkMode ? 'bg-black' : 'bg-zinc-200'}`}>
        {!data.isMuted && data.level > 0 && (
          <div className="absolute bottom-0 w-full rounded-full bg-emerald-500" style={{ height: `${data.level}%` }}></div>
        )}
        <div 
          className={`absolute w-5 h-2.5 rounded shadow-sm left-1/2 -translate-x-1/2 border ${isDarkMode ? 'bg-zinc-300 border-zinc-100' : 'bg-white border-zinc-300'}`} 
          style={{ bottom: data.isMuted ? '0%' : `${data.level}%` }}
        ></div>
      </div>
      <div className="flex gap-1 mt-4 mb-2">
        <div className={`w-6 h-5 flex items-center justify-center rounded text-[10px] font-bold ${data.isMuted ? 'bg-rose-500 text-white' : (isDarkMode ? 'bg-zinc-800 text-zinc-500' : 'bg-zinc-300 text-zinc-500')}`}>M</div>
        <div className={`w-6 h-5 flex items-center justify-center rounded text-[10px] font-bold ${isDarkMode ? 'bg-zinc-800 text-zinc-500' : 'bg-zinc-300 text-zinc-500'}`}>S</div>
      </div>
      <span className="text-[8px] font-mono opacity-50">{data.port}</span>
    </div>
  );

  const MixerSection = ({ mix }) => (
    <div className={`p-8 rounded-3xl border ${isDarkMode ? 'bg-zinc-900/20 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'} mb-8 w-full`}>
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-inherit">
        <h3 className="text-xl font-medium tracking-tight text-rose-500 uppercase">{mix.label}</h3>
        <span className="text-[10px] font-mono uppercase opacity-50 tracking-widest font-bold">Focusrite Control Mix</span>
      </div>
      <div className="flex gap-12">
        <div className="flex-1">
          <span className="text-[10px] font-mono uppercase opacity-50 block mb-4">Hardware Inputs</span>
          <div className="flex gap-3 overflow-x-auto print:overflow-visible print:flex-wrap pb-2">
            {mix.hardware.map(hw => <Fader key={hw.id} data={hw} />)}
          </div>
        </div>
        <div className="w-px bg-zinc-200 dark:bg-zinc-800 opacity-50"></div>
        <div className="flex-1">
          <span className="text-[10px] font-mono uppercase opacity-50 block mb-4">Software Playback</span>
          <div className="flex gap-3 overflow-x-auto print:overflow-visible print:flex-wrap pb-2">
            {mix.software.map(sw => <Fader key={sw.id} data={sw} />)}
          </div>
        </div>
      </div>
    </div>
  );

  const HardwareWiring = () => (
    <div className={`p-10 rounded-3xl border w-full ${isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-zinc-50 border-zinc-200'}`}>
      <h3 className="text-xs font-mono uppercase tracking-[0.3em] mb-12 text-center opacity-60">Physical Interface Wiring (Top-Down View)</h3>
      <div className="flex justify-center">
        <svg width="850" height="400" viewBox="0 0 850 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
          {/* CABLES */}
          <path d="M 690 200 C 690 380, 100 380, 100 200" stroke="#f43f5e" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
          <text x="395" y="355" fill="#f43f5e" fontSize="14" fontWeight="bold" textAnchor="middle">ZOOM LOOP CABLE (OUT 3 ➔ IN 1)</text>
          
          <path d="M 730 200 C 730 60, 450 60, 450 200" stroke="#3b82f6" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
          <text x="590" y="55" fill="#3b82f6" fontSize="14" fontWeight="bold" textAnchor="middle">SAMPLE LOOP CABLE (OUT 4 ➔ IN 5)</text>

          {/* FRONT PANEL */}
          <rect x="50" y="140" width="300" height="120" rx="10" fill={isDarkMode ? "#18181b" : "#ffffff"} stroke={isDarkMode ? "#3f3f46" : "#cbd5e1"} strokeWidth="2" />
          <text x="70" y="165" fill={isDarkMode ? "#71717a" : "#94a3b8"} fontSize="10" fontWeight="bold" letterSpacing="1">FRONT PANEL</text>
          {[100, 160, 220, 280].map((cx, i) => (
            <g key={`f-${i}`}>
              <circle cx={cx} cy="200" r="18" fill={isDarkMode ? "#27272a" : "#f8fafc"} stroke={i === 0 ? "#f43f5e" : (i === 1 || i === 2 ? "#10b981" : "#94a3b8")} strokeWidth="2" />
              <circle cx={cx} cy="200" r="6" fill="#475569" />
              <text x={cx} y="245" fill="#64748b" fontSize="9" textAnchor="middle" fontWeight="bold">IN {i+1}</text>
            </g>
          ))}

          {/* REAR PANEL */}
          <rect x="380" y="140" width="420" height="120" rx="10" fill={isDarkMode ? "#18181b" : "#ffffff"} stroke={isDarkMode ? "#3f3f46" : "#cbd5e1"} strokeWidth="2" />
          <text x="400" y="165" fill={isDarkMode ? "#71717a" : "#94a3b8"} fontSize="10" fontWeight="bold" letterSpacing="1">REAR PANEL</text>
          {[450, 500, 550, 600].map((cx, i) => (
            <g key={`r-${i}`}>
              <circle cx={cx} cy="200" r="14" fill={isDarkMode ? "#27272a" : "#f8fafc"} stroke={i === 0 ? "#3b82f6" : "#94a3b8"} strokeWidth="2" />
              <circle cx={cx} cy="200" r="5" fill="#475569" />
              <text x={cx} y="245" fill="#64748b" fontSize="9" textAnchor="middle" fontWeight="bold">IN {i+5}</text>
            </g>
          ))}
          <line x1="630" y1="180" x2="630" y2="230" stroke="#94a3b8" strokeWidth="1" opacity="0.3" />
          {[660, 700, 740, 780].map((cx, i) => (
            <g key={`o-${i}`}>
              <circle cx={cx} cy="200" r="14" fill={isDarkMode ? "#27272a" : "#f8fafc"} stroke={i === 2 ? "#f43f5e" : (i === 3 ? "#3b82f6" : "#94a3b8")} strokeWidth="2" />
              <circle cx={cx} cy="200" r="5" fill="#475569" />
              <text x={cx} y="245" fill="#64748b" fontSize="9" textAnchor="middle" fontWeight="bold">OUT {i+1}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen p-4 md:p-8 font-sans transition-colors duration-500 ${isDarkMode ? 'bg-[#0a0a0a] text-zinc-100' : 'bg-slate-50 text-zinc-900'}`}>
      
      {/* WRAPPER FOR PDF CAPTURE */}
      <div id="master-print-container" className={`max-w-7xl mx-auto p-4 md:p-10 rounded-[3rem] ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white shadow-xl shadow-slate-200/60'}`}>
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6 print:mb-8">
          <div>
            <h1 className="text-4xl font-light tracking-tighter flex items-center gap-4">
              <Settings2 className="text-rose-500" size={40} strokeWidth={1.5} /> 
              Focusrite <span className="font-black">18i8</span> Dashboard
            </h1>
            <p className="mt-3 text-sm font-mono uppercase tracking-[0.3em] opacity-40">Digital Mixer & Physical Setup</p>
          </div>
          <div className="flex items-center gap-4 print:hidden">
            {pdfError && <div className="text-rose-500 text-xs font-bold uppercase animate-pulse flex items-center gap-2"><AlertCircle size={14}/> {pdfError}</div>}
            <button 
              onClick={handleDownloadPdf} 
              disabled={isGeneratingPdf} 
              className={`p-3 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center gap-3 px-8 transition-all hover:bg-slate-50 dark:hover:bg-zinc-900 shadow-sm ${isGeneratingPdf ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isGeneratingPdf ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
              <span className="text-xs font-black uppercase tracking-widest">{isGeneratingPdf ? 'Processing...' : 'Save PDF'}</span>
            </button>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-3 rounded-full border border-zinc-200 dark:border-zinc-800 transition-all hover:bg-slate-50 dark:hover:bg-zinc-900 shadow-sm">
              {isDarkMode ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* INTERACTIVE NAVIGATION (Hidden in PDF) */}
        {!isGeneratingPdf && (
          <div className="flex gap-10 border-b border-slate-100 dark:border-zinc-900 mb-12">
            {[
              { id: 'outputs', label: 'Output Mixes' },
              { id: 'inputs', label: 'Input Preamp' },
              { id: 'guide', label: 'Hardware Wiring' }
            ].map(tab => (
              <button key={tab.id} onClick={() => setMainTab(tab.id)} className={`pb-6 text-xs font-black uppercase tracking-widest transition-all border-b-4 ${mainTab === tab.id ? 'border-rose-500 opacity-100' : 'border-transparent opacity-30 hover:opacity-100'}`}>
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* MAIN APP CONTENT */}
        {!isGeneratingPdf ? (
          <div className="animate-in fade-in duration-700">
            {mainTab === 'outputs' && (
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="w-full lg:w-72 flex flex-col gap-3">
                  <span className="text-[10px] font-mono uppercase opacity-30 tracking-[0.2em] mb-2">Select Active Output</span>
                  {Object.values(outputMixes).map(m => (
                    <button key={m.id} onClick={() => setActiveOutput(m.id)} className={`text-left p-5 rounded-2xl border transition-all text-xs font-bold uppercase tracking-widest ${activeOutput === m.id ? 'border-rose-500 bg-rose-500/5 shadow-inner' : 'border-slate-100 dark:border-zinc-900 opacity-50 hover:opacity-100'}`}>
                      {m.label}
                    </button>
                  ))}
                </div>
                <MixerSection mix={outputMixes[activeOutput]} />
              </div>
            )}

            {mainTab === 'inputs' && (
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="w-full lg:w-72 flex flex-col gap-3">
                  <span className="text-[10px] font-mono uppercase opacity-30 tracking-[0.2em] mb-2">Select Hardware Input</span>
                  {Object.values(inputSettings).map(i => (
                    <button key={i.id} onClick={() => setActiveInput(i.id)} className={`text-left p-5 rounded-2xl border transition-all text-xs font-bold uppercase tracking-widest ${activeInput === i.id ? 'border-rose-500 bg-rose-500/5 shadow-inner' : 'border-slate-100 dark:border-zinc-900 opacity-50 hover:opacity-100'}`}>
                      {i.label}
                    </button>
                  ))}
                </div>
                <div className={`flex-1 p-16 rounded-[2.5rem] border ${isDarkMode ? 'bg-zinc-900/10 border-zinc-800' : 'bg-slate-50 border-slate-100'} flex flex-col items-center justify-center min-h-[400px]`}>
                  <h2 className="text-3xl font-light mb-4">{inputSettings[activeInput].label}</h2>
                  <p className="text-sm opacity-40 text-center max-w-md mb-12 tracking-wide">{inputSettings[activeInput].desc}</p>
                  <div className="flex gap-10">
                    {inputSettings[activeInput].air !== null ? (
                      <div className="flex flex-col items-center gap-6">
                        <span className="text-[10px] font-mono uppercase opacity-30 tracking-widest">Preamp AIR</span>
                        <div className={`w-20 h-10 rounded-xl border-2 flex items-center justify-center font-black text-[10px] uppercase transition-all ${inputSettings[activeInput].air ? 'bg-amber-400 border-amber-500 text-black shadow-lg shadow-amber-400/30' : 'opacity-20 border-zinc-500'}`}>AIR</div>
                      </div>
                    ) : null}
                    {inputSettings[activeInput].pad !== null ? (
                      <div className="flex flex-col items-center gap-6">
                        <span className="text-[10px] font-mono uppercase opacity-30 tracking-widest">Input PAD</span>
                        <div className={`w-20 h-10 rounded-xl border-2 flex items-center justify-center font-black text-[10px] uppercase transition-all ${inputSettings[activeInput].pad ? 'bg-rose-500 border-rose-600 text-white shadow-lg shadow-rose-500/30' : 'opacity-20 border-zinc-500'}`}>PAD</div>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            )}

            {mainTab === 'guide' && (
              <HardwareWiring />
            )}
          </div>
        ) : (
          /* PDF MASTER VIEW: UNROLLED SINGLE SHEET */
          <div className="flex flex-col gap-24 w-full">
            <section>
              <div className="flex items-center gap-4 mb-10 text-rose-500">
                <Sliders size={24} />
                <h2 className="text-2xl font-black uppercase tracking-widest">1. Mixer Routing Configurations</h2>
              </div>
              <MixerSection mix={outputMixes.ana3} />
              <div className="html2pdf__page-break my-10" />
              <MixerSection mix={outputMixes.ana4} />
              <div className="html2pdf__page-break my-10" />
              <MixerSection mix={outputMixes.hp2} />
            </section>
            
            <div className="html2pdf__page-break break-before-page" />

            <section>
              <div className="flex items-center gap-4 mb-10 text-blue-500">
                <Repeat size={24} />
                <h2 className="text-2xl font-black uppercase tracking-widest">2. Physical Interface Wiring</h2>
              </div>
              <HardwareWiring />
              <div className="mt-16 grid grid-cols-2 gap-6">
                {Object.values(inputSettings).map(i => (
                  <div key={i.id} className="p-6 border border-slate-100 rounded-3xl bg-slate-50/50">
                    <span className="block text-xs font-black uppercase tracking-widest mb-2 text-slate-800">{i.label}</span>
                    <p className="text-[11px] leading-relaxed text-slate-500 font-medium">{i.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

      </div>
      
      {/* Footer Branding */}
      <div className="max-w-7xl mx-auto mt-12 flex justify-between items-center opacity-20 print:hidden px-4">
        <span className="text-[10px] font-mono tracking-widest uppercase">© Scarlett 18i8 Visual System</span>
        <FileText size={16} />
      </div>
    </div>
  );
}
