import { useState, useEffect } from "react";
import {
  Mail,
  MessageSquare,
  Send,
  MapPin,
  Github,
  Linkedin,
  CheckCircle,
  Copy,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const contactInfo = [
    { icon: <Mail className="w-5 h-5" />, label: "Email", value: "latehminteh@gmail.com", link: "mailto:latehminteh@gmail.com" },
    { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "Banjul, Gambia", link: null },
    { icon: <Github className="w-5 h-5" />, label: "GitHub", value: "@Dev-Minteh", link: "https://github.com/Dev-Minteh" },
    { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", value: "Connect with me", link: "https://www.linkedin.com/in/modou-lamin-minteh" },
  ];

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(""), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  async function handleCopy(text, id) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
    } catch {
      setCopied(id); // fallback visual feedback even if clipboard fails
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setLoading(true);
    setError("");

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (!accessKey) {
        throw new Error("The contact form is not configured yet. Add the Web3Forms access key to the project environment.");
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: "New portfolio message",
          from_name: "Portfolio Contact Form",
          replyto: form.email,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success === false) {
        throw new Error(result?.message || "Unable to send message");
      }

      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 2800);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Your message could not be sent. Please try again or email latehminteh@gmail.com directly."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="relative py-28 bg-black text-white overflow-hidden">
      <style>{`
        .blob{ filter: blur(58px); opacity: .7; mix-blend-mode: screen; transition: transform 200ms linear; }
        .burst { position: absolute; inset: 0; display:flex; align-items:center; justify-content:center; pointer-events:none; }
        .burst span { position:absolute; font-size:16px; animation: burst 900ms forwards ease-out; opacity:0.95; }
        @keyframes burst {
          0% { transform: translateY(0) scale(1); opacity:1 }
          100% { transform: translateY(-80px) translateX(var(--dx)) rotate(var(--rot)); opacity:0 }
        }
      `}</style>

      {/* Decorative blobs */}
      <div className="absolute -left-32 -top-20 w-96 h-96 rounded-full bg-gradient-to-tr from-purple-700/30 to-transparent blob animate-[floaty_9s_ease-in-out_infinite]" />
      <div className="absolute -right-36 -bottom-28 w-80 h-80 rounded-full bg-gradient-to-br from-emerald-500/18 to-transparent blob animate-[floaty_11s_ease-in-out_infinite]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/30 mb-4">
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-zinc-400 font-medium">Reach out</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-3">Let's Work Together</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Drop a message — freelance, collaboration, or to say hi. I reply fast.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: quick contact cards */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((c, i) => (
              <div key={i} className="p-5 rounded-2xl border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-zinc-800 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  {c.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-zinc-500">{c.label}</div>
                      {c.link ? (
                        <a href={c.link} target="_blank" rel="noreferrer" className="text-white font-medium hover:text-emerald-400 transition-colors break-all">{c.value}</a>
                      ) : (
                        <div className="text-white font-medium">{c.value}</div>
                      )}
                    </div>

                    {/* copy action for email & github */}
                    {(c.label === "Email" || c.label === "GitHub") && (
                      <button
                        type="button"
                        onClick={() => handleCopy(c.label === "Email" ? c.value : c.link || c.value, c.label)}
                        className="text-zinc-300 hover:text-white p-2 rounded-md border border-zinc-800 hover:bg-zinc-900/40 transition-colors"
                        aria-label={`Copy ${c.label}`}
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {copied === c.label && <div className="text-xs text-emerald-400 mt-2">Copied!</div>}
                </div>
              </div>
            ))}

            <div className="p-6 rounded-2xl border border-emerald-800/20 bg-emerald-950/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="text-emerald-400 font-semibold">Open to work</div>
              </div>
              <p className="text-zinc-400 text-sm">Available for freelance & remote roles — let's build something great.</p>
            </div>
          </div>

          {/* Right: interactive form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 space-y-6">
              {sent ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-400/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Thanks — message sent</h3>
                  <p className="text-zinc-400">I'll get back to you shortly. Expect a reply within 1–2 business days.</p>

                  {/* lightweight emoji burst */}
                  <div className="burst" aria-hidden>
                    {["🎉","🚀","✨","🙌","🔥"].map((em, idx) => (
                      <span key={idx} style={{
                        left: `${20 + idx*14}%`,
                        top: `${40 - idx*6}%`,
                        ['--dx']: `${(idx-2)*18}px`,
                        ['--rot']: `${(idx-2)*30}deg`
                      }}>
                        {em}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Your name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-zinc-800/40 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Your email</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-zinc-800/40 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-800/40 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  {error && <div className="text-red-500 text-sm">{error}</div>}

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-zinc-100 transition-colors"
                    >
                      <Send className="w-4 h-4" /> {loading ? "Sending..." : "Send message"}
                    </button>

                    <a
                      href="/Modou_Lamin_Minteh_CV.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                    >
                      <Mail className="w-4 h-4" /> Resume
                    </a>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

