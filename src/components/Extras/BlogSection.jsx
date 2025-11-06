/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:02:07
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { motion } from "framer-motion";
import { FadeIn } from "./motionPresets.jsx";

const posts = [
  { title: "The Rise of Street Culture", excerpt: "How culture continues to shape our brand identity.", img: "https://picsum.photos/seed/street/600/400" },
  { title: "Top 5 Sneaker Collabs", excerpt: "Rarest sneaker collaborations that defined the year.", img: "https://picsum.photos/seed/kicks/600/400" },
  { title: "Behind the Design", excerpt: "The craft behind our signature line.", img: "https://picsum.photos/seed/fashion/600/400" },
];

export default function BlogSection() {
  return (
    <section className="py-20 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <h2 className="text-3xl font-bold text-center mb-10">From the Blog</h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl shadow-surface overflow-hidden"
            >
              <img src={p.img} alt={p.title} className="w-full h-44 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
                <p className="text-muted text-sm mb-2">{p.excerpt}</p>
                <a href="#" className="text-primary text-sm font-medium hover:underline">
                  Read more →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
