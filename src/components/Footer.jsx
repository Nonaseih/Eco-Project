/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:04:05
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { motion } from "framer-motion";
import { Mail, Instagram, Twitter, Music, MessageSquare } from "lucide-react";

export default function Footer() {
  const socials = [
    { icon: <Instagram size={20} />, label: "Instagram", link: "#" },
    { icon: <Twitter size={20} />, label: "X / Twitter", link: "#" },
    { icon: <Music size={20} />, label: "TikTok", link: "#" },
    { icon: <MessageSquare size={20} />, label: "Discord", link: "#" },
  ];

  return (
    <footer className="bg-card text-text border-t border-black/10 mt-16">
      <motion.div
        className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-[2fr_1fr] gap-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Stay in the Loop</h3>
          <p className="text-muted mb-5 max-w-md">
            Get exclusive updates on new drops, events, and collabs. No spam — just pure street culture.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Subscribed successfully!");
              e.target.reset();
            }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-2"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full pl-10 pr-3 py-2.5 rounded-md border border-black/10 bg-bg text-sm focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-primary text-white px-5 py-2.5 rounded-md font-medium text-sm hover:bg-blue-700 transition"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Socials */}
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-3">Follow the Vibe</h3>
            <div className="flex gap-4 mt-3">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-bg rounded-md border border-black/10 hover:bg-primary hover:text-white transition"
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            className="mt-8 text-sm text-muted text-center md:text-right"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            © {new Date().getFullYear()} NonaSie Kicks — Built with 💙 + caffeine.
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
