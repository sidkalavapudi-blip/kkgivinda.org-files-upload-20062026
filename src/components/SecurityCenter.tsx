/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ShieldAlert, Key, RefreshCw, X, FileLock2, HelpCircle, Lock, LayoutGrid, Radio, Check } from 'lucide-react';
import { generateE2EEKeyPair, E2EEKeys } from '../utils/crypto';

interface SecurityCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SecurityCenter({ isOpen, onClose }: SecurityCenterProps) {
  const [keys, setKeys] = useState<E2EEKeys | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [events, setEvents] = useState<Array<{ id: string; type: string; details: string; time: string }>>([]);
  const [copiedKey, setCopiedKey] = useState<'pub' | 'priv' | null>(null);

  // Initialize keys on mount
  useEffect(() => {
    loadKeys();
    loadEvents();

    const interval = setInterval(loadEvents, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadKeys = async () => {
    const keyPair = await generateE2EEKeyPair();
    setKeys(keyPair);
  };

  const loadEvents = () => {
    const rawEvents = localStorage.getItem('e2ee_crypto_events') || '[]';
    // Let's cap events displayed to the last 15
    const parsed = JSON.parse(rawEvents).reverse().slice(0, 15);
    setEvents(parsed);
  };

  const handleRotateKeys = async () => {
    setIsGenerating(true);
    // Clear old keys
    sessionStorage.removeItem('e2ee_public_key');
    sessionStorage.removeItem('e2ee_private_key');
    sessionStorage.removeItem('e2ee_pub_thumb');
    sessionStorage.removeItem('e2ee_priv_thumb');

    // Generate fresh ones
    setTimeout(async () => {
      const keyPair = await generateE2EEKeyPair();
      setKeys(keyPair);
      setIsGenerating(false);

      // Record rotatory event
      addCryptoEvent('Key Rotation', `Rotated 2048-bit RSA keys. Active client fingerprint updated to ${keyPair.publicKeyThumbprint}`);
    }, 1200);
  };

  const addCryptoEvent = (type: string, details: string) => {
    const rawEvents = localStorage.getItem('e2ee_crypto_events') || '[]';
    const parsed = JSON.parse(rawEvents);
    const newEvent = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      details,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    parsed.push(newEvent);
    localStorage.setItem('e2ee_crypto_events', JSON.stringify(parsed));
    loadEvents();
  };

  const handleCopy = (type: 'pub' | 'priv') => {
    if (!keys) return;
    const val = type === 'pub' ? keys.publicKeyBase64 : keys.privateKeyBase64;
    navigator.clipboard.writeText(val);
    setCopiedKey(type);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-55 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-stone-950/70 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Content container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-3xl bg-stone-900 border border-amber-500/25 rounded-2xl shadow-2xl z-10 flex flex-col text-stone-100 font-sans"
          style={{ maxHeight: 'calc(100vh - 3rem)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 sm:p-8 border-b border-amber-900/40 bg-stone-900/95 sticky top-0 z-20 rounded-t-2xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold text-amber-100 flex items-center gap-2">
                  Client E2EE Security Center
                </h2>
                <div className="flex items-center gap-1.5 mt-0.5" id="e2ee_status_header_meta">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  <p className="text-[10px] text-stone-400 font-mono uppercase tracking-wider">
                    Dynamic Brass-Plate Encryption Shield: ACTIVE
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-200 hover:bg-stone-800 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            
            {/* Quick explanation banner */}
            <div className="p-4 bg-amber-500/5 rounded-xl border border-amber-500/15 flex gap-3 text-xs leading-relaxed text-stone-300">
              <FileLock2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-100 block mb-1">How End-to-End Encryption works here:</span>
                All private inquiries, telephone inputs, temple assessment details, and simulated wire submissions are locked locally in your browser using <strong>2048-bit RSA-OAEP</strong> before storage or display. Unprocessed text never leaves this local instance. Only you hold the decryption matching keys.
              </div>
            </div>

            {/* Keys Visualizer Segment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Public/Encrypt Key Card */}
              <div className="p-5 rounded-xl bg-stone-950/60 border border-amber-500/15 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded">
                      Public Encryption Key
                    </span>
                    <span className="text-[10px] text-emerald-400 font-semibold">• Shareable</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Key className="w-4 h-4 text-amber-500 shrink-0" />
                    <code className="text-xs text-amber-200 font-mono select-all truncate max-w-[200px]">
                      {keys?.publicKeyThumbprint || 'Generating...'}
                    </code>
                  </div>
                  <p className="text-[11px] text-stone-400 leading-normal mb-4">
                    This public key encrypts your inputs. It can safely travel over network pipes.
                  </p>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy('pub')}
                    className="flex-1 py-1 px-3 bg-stone-800 hover:bg-stone-750 active:bg-stone-900 text-stone-300 text-[11px] font-bold rounded-lg border border-stone-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    {copiedKey === 'pub' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <LayoutGrid className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'pub' ? 'Copied' : 'Copy Public Key'}</span>
                  </button>
                </div>
              </div>

              {/* Private/Decrypt Key Card */}
              <div className="p-5 rounded-xl bg-stone-950/60 border border-amber-500/15 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded">
                      Private Decryption Key
                    </span>
                    <span className="text-[10px] text-red-400 font-semibold">• Offline Only</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="w-4 h-4 text-red-400 shrink-0" />
                    <code className="text-xs text-red-200 font-mono select-all truncate max-w-[200px]">
                      {keys?.privateKeyThumbprint || 'Generating...'}
                    </code>
                  </div>
                  <p className="text-[11px] text-stone-400 leading-normal mb-4">
                    This key decrypts your messages. It NEVER gets uploaded and stays strictly on this device.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy('priv')}
                    className="flex-1 py-1 px-3 bg-stone-800 hover:bg-stone-750 active:bg-stone-900 text-stone-400 text-[11px] font-bold rounded-lg border border-stone-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    {copiedKey === 'priv' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <LayoutGrid className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'priv' ? 'Copied' : 'Copy Private Key'}</span>
                  </button>
                  <button
                    onClick={handleRotateKeys}
                    disabled={isGenerating}
                    className="px-3 bg-amber-600 hover:bg-amber-500 disabled:bg-stone-800 disabled:text-stone-600 disabled:border-stone-700 active:bg-amber-700 text-white border border-amber-500/20 rounded-lg transition-colors flex items-center justify-center"
                    title="Rotate Keypair"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

            </div>

            {/* Cryptographic Event Log Terminal */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase font-mono">
                  <Radio className="w-3.5 h-3.5 animate-pulse text-red-500" />
                  Dynamic Encryption Monitor
                </span>
                <span className="text-[10px] text-stone-500 font-mono">Real-time Browser Pipeline</span>
              </div>
              <div className="bg-black/80 rounded-xl p-4 font-mono text-[11px] overflow-y-auto max-h-[160px] border border-stone-800 space-y-1.5 text-stone-400 scrollbar-thin">
                {events.length === 0 ? (
                  <p className="text-stone-600 italic">No E2EE transactions captured yet. Try submitting the Contact inquiry or registering a Temple to view the real-time encrypted data pipeline.</p>
                ) : (
                  events.map(ev => (
                    <div key={ev.id} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-stone-600 shrink-0">[{ev.time}]</span>
                      <span className="text-orange-400 shrink-0 font-bold uppercase text-[9px] bg-orange-950/50 border border-orange-900/45 px-1 rounded">{ev.type}</span>
                      <span className="text-stone-300 select-all">{ev.details}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Technical Parameters Accents */}
            <div className="flex flex-wrap justify-between items-center text-[10px] text-stone-500 font-mono pt-4 border-t border-amber-900/20 gap-2">
              <span>Standard: <strong className="text-stone-400 font-bold">RSA-OAEP-2048 + AES-GCM-256</strong></span>
              <span>Entropy Source: <strong className="text-stone-400 font-bold">window.crypto.getRandomValues</strong></span>
              <span>Integrity: <strong className="text-stone-400 font-bold">SHA-256 Verification</strong></span>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
