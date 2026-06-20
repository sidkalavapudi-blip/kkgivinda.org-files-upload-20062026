import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, UploadCloud, MapPin, Landmark, BookOpen, User, CheckCircle2 } from 'lucide-react';
import { generateE2EEKeyPair, encryptPayload } from '../utils/crypto';

interface TempleSubmissionFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TempleSubmissionForm({ isOpen, onClose }: TempleSubmissionFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Secure the form data under active RSA keypair in-browser
    try {
      const keys = await generateE2EEKeyPair();
      
      const formEl = e.currentTarget as HTMLFormElement;
      // Extract inputs dynamically for cryptogram confirmation
      const nameInput = formEl.elements.namedItem('temple_name') as HTMLInputElement | null;
      const contactInput = formEl.elements.namedItem('name') as HTMLInputElement | null;
      const templeNameValue = nameInput?.value || "Ancient Heritage Temple Under Restoration";
      const contactValue = contactInput?.value || "Inquirer";

      const rawPayload = JSON.stringify({
        templeName: templeNameValue,
        submitter: contactValue,
        date: new Date().toLocaleDateString('en-IN')
      });

      await encryptPayload(rawPayload, keys.publicKeyBase64, keys.publicKeyThumbprint);

      // Save transactions directly to the E2EE ledger for live updates
      const currentLogStr = localStorage.getItem('e2ee_crypto_events') || '[]';
      const parsedLogs = JSON.parse(currentLogStr);
      parsedLogs.push({
        id: Math.random().toString(36).substr(2, 9),
        type: 'Temple E2EE',
        details: `Encrypted heritage registration payload for '${templeNameValue.substring(0, 18)}...' asymmetrically using RSA-OAEP-2048`,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      });
      localStorage.setItem('e2ee_crypto_events', JSON.stringify(parsedLogs));

    } catch (err) {
      console.warn("Client E2EE logging skipped:", err);
    }

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl my-auto z-10 flex flex-col border border-amber-200"
          style={{ maxHeight: 'calc(100vh - 2rem)' }}
        >
          <div className="flex items-center justify-between p-6 sm:p-8 border-b border-stone-200/60 sticky top-0 bg-white/95 backdrop-blur z-20 rounded-t-2xl">
            <div>
              <h2 className="text-2xl font-serif font-bold text-amber-950">Submit a Temple</h2>
              <p className="text-sm text-stone-500 mt-1">Provide details of an ancient temple requiring restoration or assessment.</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 sm:p-8 overflow-y-auto">
            {isSubmitted ? (
              <div className="py-16 text-center">
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-stone-900 mb-2">Submission Received</h3>
                <p className="text-stone-600">Thank you for bringing this heritage site to our attention. Our assessment team will review the details.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                
                {/* 1. Contact Information */}
                <section>
                  <div className="flex items-center gap-2 mb-4 border-b border-stone-200 pb-2">
                    <User className="w-5 h-5 text-orange-600" />
                    <h3 className="text-lg font-bold text-amber-900">Your Identity & Connection</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Full Name</label>
                      <input type="text" name="name" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="e.g. Ram Sharma" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Email Address</label>
                      <input type="email" name="email" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="e.g. ram@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Phone Number</label>
                      <input type="tel" name="phone" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Relationship to Temple</label>
                      <input type="text" name="relationship_to_temple" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="e.g. Devotee, Priest, Local Resident" />
                    </div>
                  </div>
                </section>

                {/* 2. Temple Foundation Details */}
                <section>
                  <div className="flex items-center gap-2 mb-4 border-b border-stone-200 pb-2">
                    <Landmark className="w-5 h-5 text-orange-600" />
                    <h3 className="text-lg font-bold text-amber-900">Temple Specifics</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Primary Temple Name</label>
                      <input type="text" name="temple_name" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="e.g. Sri Rama Swamy Temple" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Local / Vernacular Name</label>
                      <input type="text" name="local_name" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="Local name mapping" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Primary Deity (Moolavar)</label>
                      <input type="text" name="deity" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="e.g. Shiva, Vishnu, Hanuman" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Temple Type / Architecture</label>
                      <input type="text" name="temple_type" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="e.g. Dravidian, Vesara, Cave Temple" />
                    </div>
                  </div>
                </section>

                {/* 3. Location */}
                <section>
                  <div className="flex items-center gap-2 mb-4 border-b border-stone-200 pb-2">
                    <MapPin className="w-5 h-5 text-orange-600" />
                    <h3 className="text-lg font-bold text-amber-900">Geographic Location</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Village / City</label>
                      <input type="text" name="village" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">District</label>
                      <input type="text" name="district" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">State</label>
                      <input type="text" name="state" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Country</label>
                      <input type="text" name="country" defaultValue="India" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm bg-stone-50" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Nearest Landmark (Optional)</label>
                      <input type="text" name="nearest_landmark" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" />
                    </div>
                    <div className="lg:col-span-3">
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Google Maps Coordinates / URL</label>
                      <input type="url" name="google_maps_link" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="https://maps.google.com/..." />
                    </div>
                  </div>
                </section>

                {/* 4. History & Preservation Stats */}
                <section>
                  <div className="flex items-center gap-2 mb-4 border-b border-stone-200 pb-2">
                    <BookOpen className="w-5 h-5 text-orange-600" />
                    <h3 className="text-lg font-bold text-amber-900">Historical Footprint</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Estimated Age / Century</label>
                      <input type="text" name="estimated_age" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="e.g. 12th Century CE, 500+ years" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Constructed By (Dynasty/Ruler)</label>
                      <input type="text" name="dynasty" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="e.g. Cholas, Pallavas, Kakatiyas" />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Stala Puranam (Historical Legends / Significance)</label>
                    <textarea name="historical_story" rows={3} className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm resize-y" placeholder="Briefly detail local mythologies or verified history..."></textarea>
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Current Structural Condition</label>
                    <select name="temple_condition" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm bg-white">
                      <option value="">Select current state</option>
                      <option value="Dilapidated (Immediate collapse risk)">Dilapidated (Immediate collapse risk)</option>
                      <option value="Severe Damage (Needs urgent funding)">Severe Damage</option>
                      <option value="Moderate (Requires maintenance and patchwork)">Moderate Issues</option>
                      <option value="Stable (Requires only cosmetic repairs)">Stable (Routine upkeep)</option>
                      <option value="Functioning (Needs priest support)">Functioning (But abandoned/lacks priest)</option>
                    </select>
                  </div>
                </section>

                {/* 5. Intricate Details */}
                <section>
                  <h3 className="text-lg font-bold text-amber-900 border-b border-stone-200 pb-2 mb-4">Architecture & Archaeology</h3>
                  
                  <div className="mb-6">
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">Surviving Features (Check all that apply)</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {['Garbhagriha (Sanctum)', 'Vimanam (Tower)', 'Mahamandapam', 'Dwajasthambam', 'Pushkarini / Koneru', 'Gopuram', 'Ancient Statues', 'Sacred Grove (Sthala Vriksham)'].map(feature => (
                        <label key={feature} className="flex items-start gap-2 cursor-pointer group">
                          <input type="checkbox" name="features" value={feature} className="mt-0.5 rounded text-orange-600 focus:ring-orange-500 border-stone-300 cursor-pointer" />
                          <span className="text-sm text-stone-600 group-hover:text-stone-900">{feature}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Inscriptions Present?</label>
                      <div className="flex gap-4 mt-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="inscription_present" value="Yes" className="text-orange-600 focus:ring-orange-500 border-stone-300 cursor-pointer" />
                          <span className="text-sm text-stone-600">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="inscription_present" value="No" className="text-orange-600 focus:ring-orange-500 border-stone-300 cursor-pointer" />
                          <span className="text-sm text-stone-600">No</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="inscription_present" value="Unknown" defaultChecked className="text-orange-600 focus:ring-orange-500 border-stone-300 cursor-pointer" />
                          <span className="text-sm text-stone-600">Unknown</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Inscription Remarks</label>
                      <input type="text" name="inscription_notes" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm" placeholder="Language (e.g. Telugu, Tamil, Sanskrit)..." />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Broader Historical Importance</label>
                    <textarea name="historical_importance" rows={2} className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm resize-y" placeholder="Why should this be preserved urgently..."></textarea>
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Additional Notes</label>
                    <textarea name="additional_notes" rows={2} className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm resize-y" placeholder="Any legal disputes, community concerns, etc..."></textarea>
                  </div>
                </section>

                {/* 6. Media */}
                <section>
                  <h3 className="text-lg font-bold text-amber-900 border-b border-stone-200 pb-2 mb-4">Photographic Evidence</h3>
                  <div className="border-2 border-dashed border-stone-300 rounded-xl p-8 text-center bg-stone-50 hover:bg-stone-100 transition-colors group cursor-pointer relative">
                    <input type="file" multiple name="photo_uploads" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <UploadCloud className="w-8 h-8 text-stone-400 mx-auto mb-3 group-hover:text-orange-500 transition-colors" />
                    <p className="text-sm font-medium text-stone-700">Drop temple photos here or click to browse.</p>
                    <p className="text-xs text-stone-500 mt-1">Upload recent imagery (Max 10MB per file, JPG/PNG)</p>
                  </div>
                </section>

                {/* 7. Consents */}
                <section className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" name="consent_contact" required className="mt-1 rounded text-orange-600 focus:ring-orange-500 border-stone-300" />
                    <span className="text-sm text-stone-600">I consent to the Trust contacting me via phone/email to verify these details.</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" name="consent_publish" required className="mt-1 rounded text-orange-600 focus:ring-orange-500 border-stone-300" />
                    <span className="text-sm text-stone-600">I confirm the information and images are authentic, and consent to their use in the Trust's public ledger / assessment directories.</span>
                  </label>
                </section>

                {/* Submit Container */}
                <div className="pt-4 flex justify-end gap-3 sticky bottom-0 bg-white/95 backdrop-blur border-t border-stone-200/60 p-4 -mx-6 sm:-mx-8">
                  <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer">
                    Cancel
                  </button>
                  <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer inline-flex items-center gap-2">
                    Submit Structure for Assessment
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
