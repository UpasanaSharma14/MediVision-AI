import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setStatus({
        type: "error",
        message: "Please fill in all fields.",
      });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:8000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to send message.");
      }

      setStatus({
        type: "success",
        message: "Message sent successfully! We'll get back to you soon.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      setStatus({
        type: "error",
        message:
          error.message ||
          "Unable to send message. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900 to-blue-950 py-10">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-cyan-400/20 blur-[180px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-[180px]" />

      <div className="relative max-w-7xl mx-auto px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 font-semibold tracking-widest">
            CONTACT US
          </span>

          <h1 className="mt-6 text-5xl lg:text-6xl font-extrabold text-white">
            Let's Connect
          </h1>

          <p className="mt-5 text-lg text-slate-300 max-w-2xl mx-auto leading-8">
            Have questions about MediVision AI?
            We'd love to hear from you.
            Send us a message and our team will get back to you shortly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-[35px] bg-white/10 backdrop-blur-xl border border-white/10 p-10"
          >
            <h2 className="text-3xl font-bold text-white mb-10">
              Contact Information
            </h2>

            <div className="space-y-8">

              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center">
                  <Mail className="text-white" />
                </div>

                <div>
                  <p className="text-cyan-300 font-semibold">
                    Email
                  </p>

                  <p className="text-slate-300">
                    support@medivision.ai
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center">
                  <Phone className="text-white" />
                </div>

                <div>
                  <p className="text-cyan-300 font-semibold">
                    Phone
                  </p>

                  <p className="text-slate-300">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center">
                  <MapPin className="text-white" />
                </div>

                <div>
                  <p className="text-cyan-300 font-semibold">
                    Location
                  </p>

                  <p className="text-slate-300">
                    Jammu, Jammu & Kashmir, India
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-12 rounded-3xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-8 border border-cyan-400/20">
              <h3 className="text-2xl font-bold text-white">
                Need Assistance?
              </h3>

              <p className="mt-4 text-slate-300 leading-8">
                Whether you're a student, researcher or healthcare
                professional, we're here to help you explore the power
                of AI-driven medical diagnosis.
              </p>
            </div>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-[35px] bg-white/10 backdrop-blur-xl border border-white/10 p-10"
          >

            <h2 className="text-3xl font-bold text-white mb-8">
              Send Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-slate-300 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-slate-300 outline-none focus:border-cyan-400"
              />

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-slate-300 outline-none focus:border-cyan-400"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                placeholder="Write your message..."
                className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-slate-300 outline-none focus:border-cyan-400 resize-none"
              />

              {/* STATUS MESSAGE */}
              {status.message && (
                <div
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                    status.type === "success"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                      : "bg-red-500/20 text-red-300 border border-red-400/30"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle size={20} />
                  ) : (
                    <AlertCircle size={20} />
                  )}

                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-700 disabled:cursor-not-allowed text-white py-4 text-lg font-semibold transition-all duration-300 shadow-xl"
              >
                {loading ? (
                  <>
                    <Loader2
                      size={20}
                      className="animate-spin"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>

            </form>

          </motion.div>

        </div>
      </div>
    </section>
  );
}