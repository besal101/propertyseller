import { useState } from "react";
import { X, CheckCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { type Unit } from "../data/masterplan";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  unit?: Unit | null;
}

export function EnquiryModal({ isOpen, onClose, unit }: EnquiryModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            {submitted ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-[20px] text-[#0A0A14] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Enquiry Submitted
                </h3>
                <p className="text-[13px] text-[#0A0A14]/50 mb-6">
                  Our team will contact you within 24 hours. Your reference number is{" "}
                  <strong className="text-[#0A0A14]">ENQ-{Math.floor(Math.random() * 9000) + 1000}</strong>
                </p>
                <button
                  onClick={handleClose}
                  className="px-6 py-2.5 bg-[#0A0A14] text-white rounded-xl text-[13px] hover:bg-[#1a1a2e] transition"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between p-5 border-b border-[#0A0A14]/8">
                  <div>
                    <h3 className="text-[18px] text-[#0A0A14]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Register Interest
                    </h3>
                    {unit && (
                      <p className="text-[12px] text-[#0A0A14]/40 mt-0.5">
                        Unit {unit.id} · {unit.type}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={handleClose}
                    className="w-8 h-8 rounded-full bg-[#0A0A14]/5 flex items-center justify-center hover:bg-[#0A0A14]/10 transition"
                  >
                    <X className="w-4 h-4 text-[#0A0A14]/50" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                  <div>
                    <label className="block text-[12px] text-[#0A0A14]/50 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-4 py-2.5 bg-[#F5F5F7] border border-transparent rounded-xl text-[14px] placeholder:text-[#0A0A14]/25 focus:border-[#0A0A14]/20 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#0A0A14]/50 mb-1.5">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 bg-[#F5F5F7] border border-transparent rounded-xl text-[14px] placeholder:text-[#0A0A14]/25 focus:border-[#0A0A14]/20 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#0A0A14]/50 mb-1.5">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 50 000 0000"
                      className="w-full px-4 py-2.5 bg-[#F5F5F7] border border-transparent rounded-xl text-[14px] placeholder:text-[#0A0A14]/25 focus:border-[#0A0A14]/20 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#0A0A14]/50 mb-1.5">Message (optional)</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Any specific requirements..."
                      rows={3}
                      className="w-full px-4 py-2.5 bg-[#F5F5F7] border border-transparent rounded-xl text-[14px] placeholder:text-[#0A0A14]/25 focus:border-[#0A0A14]/20 focus:outline-none transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-[#0A0A14] text-white rounded-xl text-[14px] hover:bg-[#1a1a2e] disabled:opacity-60 transition flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                      </>
                    ) : (
                      "Submit Enquiry"
                    )}
                  </button>
                  <p className="text-[10px] text-[#0A0A14]/30 text-center">
                    By submitting, you agree to our Privacy Policy and consent to being contacted.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
