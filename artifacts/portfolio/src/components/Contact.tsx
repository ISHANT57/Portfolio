import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, User, MessageSquare, Check, Github, Loader2 } from "lucide-react";
import { SiInstagram, SiLeetcode } from "react-icons/si";
import { Linkedin as LinkedinIcon } from "lucide-react";
import { goExternal } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// Messages go straight to the inbox: Web3Forms first, FormSubmit if that fails, and a
// prefilled email in the visitor's mail app as the last resort. The Web3Forms key is public
// by design: it can only deliver to the address it was issued for.
const CONTACT_EMAIL = "ishantbhoyar59@gmail.com";
const WEB3FORMS_KEY = "4e828369-74b0-48c5-bc3d-95914ea4a0c2";

type ContactForm = { name: string; email: string; message: string };

async function postJson(url: string, body: object) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  });
  const data = await res.json();
  // FormSubmit answers success as the string "true".
  if (!res.ok || !(data.success === true || data.success === "true")) throw new Error(data.message);
}

async function deliver(form: ContactForm) {
  const subject = `Portfolio message from ${form.name}`;
  try {
    await postJson("https://api.web3forms.com/submit", {
      access_key: WEB3FORMS_KEY, subject, from_name: "Portfolio contact form", replyto: form.email, ...form,
    });
  } catch {
    await postJson(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
      _subject: subject, _template: "table", _captcha: "false", _replyto: form.email, ...form,
    });
  }
}

function openMailDraft(form: ContactForm) {
  const subject = `Portfolio message from ${form.name}`;
  const body = `${form.message}\n\n— ${form.name} (${form.email})`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const directContacts = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "ishantbhoyar59@gmail.com",
    color: "var(--ac-form)",
    action: "copy",
    testId: "contact-email",
  },
  {
    icon: Phone,
    label: "PHONE",
    value: "+91 7798881236",
    color: "var(--ac-ink)",
    action: "tel:+917798881236",
    testId: "contact-phone",
  },
  {
    icon: MapPin,
    label: "LOCATION",
    value: "Sitare University, Lucknow",
    color: "color-mix(in srgb, #60a5fa, black var(--shade))",
    action: null,
    testId: "contact-location",
  },
];

const socials = [
  { icon: Github,        label: "GitHub",    href: "https://github.com/ISHANT57",                        color: "color-mix(in srgb, #e2e8f0, black var(--shade))" },
  { icon: LinkedinIcon,  label: "LinkedIn",  href: "https://linkedin.com/in/ishant-bhoyar-555413214",    color: "color-mix(in srgb, #0ea5e9, black var(--shade))" },
  { icon: SiInstagram,   label: "Instagram", href: "https://instagram.com/ishant_bhoyar",                color: "color-mix(in srgb, #e1306c, black var(--shade))" },
  { icon: SiLeetcode,    label: "LeetCode",  href: "https://leetcode.com/u/Ishant_57/",                  color: "color-mix(in srgb, #f97316, black var(--shade))" },
];

export function Contact() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [viaEmail, setViaEmail] = useState(false);
  const [sending, setSending] = useState(false);

  const handleEmailCopy = () => {
    navigator.clipboard.writeText("ishantbhoyar59@gmail.com").then(() => {
      setCopied(true);
      toast({ title: "Email copied!", description: "ishantbhoyar59@gmail.com copied to clipboard." });
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message)
      return;

    setSending(true);

    try {
      await deliver(form);
      setViaEmail(false);
      setSubmitted(true);
      toast({ title: "Success", description: "Message sent successfully" });
    } catch {
      openMailDraft(form);
      setViaEmail(true);
      setSubmitted(true);
      toast({ title: "Opening your mail app", description: "The message couldn't be sent from here, so it's ready to send by email." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-violet-600/12 -bottom-24 left-1/2 -translate-x-1/2" />
      <div className="orb w-[300px] h-[300px] bg-blue-600/10 top-0 -right-16" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="section-divider mb-24" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mt-2">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="mt-4 text-sm max-w-md mx-auto leading-relaxed" style={{ color: "rgba(var(--ink-rgb),0.62)" }}>
            Have a project in mind or just want to say hi? I'm always open to discussing new
            opportunities and creative ideas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">

          {/* LEFT — Send a Message form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl p-8"
            style={{
              background: "var(--surface-solid)",
              border: "1px solid rgba(var(--ink-rgb),0.07)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
            }}
          >
            <div className="mb-6">
              <h3 className="text-xl font-bold" style={{ color: "rgba(var(--ink-rgb),0.92)" }}>Send a Message</h3>
              <p className="text-sm mt-1" style={{ color: "rgba(var(--ink-rgb),0.62)" }}>I'll get back to you within 24 hours.</p>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 gap-4"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(74,222,128,0.12)", border: "1px solid rgba(74,222,128,0.25)" }}>
                    <Check className="w-8 h-8" style={{ color: "color-mix(in srgb, #4ade80, black var(--shade))" }} />
                  </div>
                  <p className="text-lg font-bold" style={{ color: "rgba(var(--ink-rgb),0.9)" }}>{viaEmail ? "Almost there!" : "Message Sent!"}</p>
                  <p className="text-sm text-center" style={{ color: "rgba(var(--ink-rgb),0.62)" }}>
                    {viaEmail
                      ? <>Thanks {form.name}! Press send in your mail app, or write to {CONTACT_EMAIL}.</>
                      : <>Thanks {form.name}! I'll be in touch soon.</>}
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                    className="mt-2 text-xs font-mono px-4 py-2 rounded-lg transition-all hover:opacity-80"
                    style={{ background: "rgba(var(--ac-glow-rgb),0.15)", color: "var(--ac-ink)", border: "1px solid rgba(var(--ac-glow-rgb),0.25)" }}
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="flex items-center gap-2 text-[11px] font-mono font-semibold mb-2 tracking-widest"
                      style={{ color: "var(--ac-form)" }}>
                      <User className="w-3 h-3" /> YOUR NAME
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: "rgba(var(--ink-rgb),0.04)",
                        border: "1px solid rgba(var(--ink-rgb),0.08)",
                        color: "rgba(var(--ink-rgb),0.85)",
                        borderLeft: "2px solid var(--ac-form)",
                      }}
                      onFocus={e => { (e.target as HTMLInputElement).style.borderColor = "color-mix(in srgb, var(--ac-form) 38%, transparent)"; (e.target as HTMLInputElement).style.boxShadow = "0 0 0 2px rgba(var(--ac-glow-rgb),0.12)"; }}
                      onBlur={e => { (e.target as HTMLInputElement).style.borderColor = "rgba(var(--ink-rgb),0.08)"; (e.target as HTMLInputElement).style.borderLeft = "2px solid var(--ac-form)"; (e.target as HTMLInputElement).style.boxShadow = "none"; }}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="flex items-center gap-2 text-[11px] font-mono font-semibold mb-2 tracking-widest"
                      style={{ color: "rgba(var(--ink-rgb),0.62)" }}>
                      <Mail className="w-3 h-3" /> YOUR EMAIL
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: "rgba(var(--ink-rgb),0.04)",
                        border: "1px solid rgba(var(--ink-rgb),0.08)",
                        color: "rgba(var(--ink-rgb),0.85)",
                      }}
                      onFocus={e => { (e.target as HTMLInputElement).style.borderColor = "color-mix(in srgb, var(--ac-form) 38%, transparent)"; (e.target as HTMLInputElement).style.boxShadow = "0 0 0 2px rgba(var(--ac-glow-rgb),0.12)"; }}
                      onBlur={e => { (e.target as HTMLInputElement).style.borderColor = "rgba(var(--ink-rgb),0.08)"; (e.target as HTMLInputElement).style.boxShadow = "none"; }}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="flex items-center gap-2 text-[11px] font-mono font-semibold mb-2 tracking-widest"
                      style={{ color: "rgba(var(--ink-rgb),0.62)" }}>
                      <MessageSquare className="w-3 h-3" /> YOUR MESSAGE
                    </label>
                    <textarea
                      placeholder="Tell me about your project..."
                      rows={5}
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                      style={{
                        background: "rgba(var(--ink-rgb),0.04)",
                        border: "1px solid rgba(var(--ink-rgb),0.08)",
                        color: "rgba(var(--ink-rgb),0.85)",
                      }}
                      onFocus={e => { (e.target as HTMLTextAreaElement).style.borderColor = "color-mix(in srgb, var(--ac-form) 38%, transparent)"; (e.target as HTMLTextAreaElement).style.boxShadow = "0 0 0 2px rgba(var(--ac-glow-rgb),0.12)"; }}
                      onBlur={e => { (e.target as HTMLTextAreaElement).style.borderColor = "rgba(var(--ink-rgb),0.08)"; (e.target as HTMLTextAreaElement).style.boxShadow = "none"; }}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                    style={{
                      background: "rgba(var(--ink-rgb),0.06)",
                      border: "1px solid rgba(var(--ink-rgb),0.12)",
                      color: "rgba(var(--ink-rgb),0.9)",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(var(--ac-glow-rgb),0.15)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(var(--ac-glow-rgb),0.4)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--ac-soft)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(var(--ink-rgb),0.06)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(var(--ink-rgb),0.12)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(var(--ink-rgb),0.9)"; }}
                    data-testid="contact-send"
                  >
                    {sending ? <><Loader2 className="w-4 h-4 animate-spin" /> SENDING…</> : <>SEND MESSAGE <Send className="w-4 h-4" /></>}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* RIGHT — Direct contact + socials */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Direct Contact */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Send className="w-4 h-4" style={{ color: "var(--ac-form)" }} />
                <h3 className="text-base font-bold" style={{ color: "rgba(var(--ink-rgb),0.9)" }}>Direct Contact</h3>
              </div>
              <div className="space-y-3">
                {directContacts.map((item, i) => {
                  const Icon = item.icon;
                  const isEmail = item.action === "copy";

                  return (
                    <motion.div
                      key={item.testId}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.07 }}
                      className="flex items-center gap-4 px-5 py-4 rounded-xl cursor-pointer transition-all duration-200 group"
                      style={{
                        background: "var(--surface-solid)",
                        border: "1px solid rgba(var(--ink-rgb),0.07)",
                      }}
                      onClick={() => {
                        if (isEmail) handleEmailCopy();
                        else if (item.action && item.action.startsWith("tel:")) goExternal(item.action);
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = `color-mix(in srgb, ${item.color} 25%, transparent)`;
                        (e.currentTarget as HTMLDivElement).style.background = `color-mix(in srgb, ${item.color} 3%, transparent)`;
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(var(--ink-rgb),0.07)";
                        (e.currentTarget as HTMLDivElement).style.background = "var(--surface-solid)";
                      }}
                      data-testid={item.testId}
                    >
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110"
                        style={{ background: `color-mix(in srgb, ${item.color} 8%, transparent)`, border: `1px solid color-mix(in srgb, ${item.color} 16%, transparent)`, color: item.color }}>
                        <AnimatePresence mode="wait" initial={false}>
                          {isEmail && copied ? (
                            <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}>
                              <Check className="w-4 h-4" style={{ color: "color-mix(in srgb, #4ade80, black var(--shade))" }} />
                            </motion.span>
                          ) : (
                            <motion.span key="icon" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}>
                              <Icon aria-hidden="true" className="w-4 h-4" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono tracking-widest mb-0.5" style={{ color: "rgba(var(--ink-rgb),0.62)" }}>{item.label}</p>
                        <p className="text-sm font-semibold truncate transition-colors duration-200 group-hover:text-foreground"
                          style={{ color: isEmail && copied ? "color-mix(in srgb, #4ade80, black var(--shade))" : "rgba(var(--ink-rgb),0.8)" }}>
                          {isEmail && copied ? "Copied!" : item.value}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Social Presence */}
            <div>
              <h3 className="text-base font-bold mb-5" style={{ color: "rgba(var(--ink-rgb),0.9)" }}>Social Presence</h3>
              <div className="flex items-center gap-3">
                {socials.map(social => {
                  const Icon = social.icon;
                  return (
                    <motion.button
                      key={social.label}
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      onClick={() => goExternal(social.href)}
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200"
                      style={{
                        background: "rgba(var(--ink-rgb),0.05)",
                        border: "1px solid rgba(var(--ink-rgb),0.08)",
                        color: "rgba(var(--ink-rgb),var(--dim))",
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = `color-mix(in srgb, ${social.color} 8%, transparent)`;
                        (e.currentTarget as HTMLButtonElement).style.borderColor = `color-mix(in srgb, ${social.color} 25%, transparent)`;
                        (e.currentTarget as HTMLButtonElement).style.color = social.color;
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = "rgba(var(--ink-rgb),0.05)";
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(var(--ink-rgb),0.08)";
                        (e.currentTarget as HTMLButtonElement).style.color = "rgba(var(--ink-rgb),var(--dim))";
                      }}
                      title={social.label}
                      aria-label={social.label}
                    >
                      <Icon aria-hidden="true" className="w-5 h-5" />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
