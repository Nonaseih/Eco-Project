/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:02:16
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

const useCountUp = (value) => {
  const controls = useAnimation();
  useEffect(() => {
    controls.start({ val: value, transition: { duration: 1.5 } });
  }, [value]);
  return controls;
};

export default function FunFacts() {
  const facts = [
    { number: 10000, label: "Pairs Sold" },
    { number: 50, label: "Collabs Done" },
    { number: 30, label: "Cities Reached" },
    { number: 999, label: "Hours of Street Cred" },
  ];

  return (
    <section className="py-16 bg-primary text-white text-center">
      <motion.div
        className="max-w-5xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-8"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0, y: 40 },
          show: { opacity: 1, y: 0, transition: { staggerChildren: 0.2 } },
        }}
      >
        {facts.map((f, i) => (
          <motion.div key={i} variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
            <motion.div
              className="text-3xl font-bold"
              animate={{ scale: [0.9, 1.05, 1] }}
              transition={{ duration: 0.6 }}
            >
              {f.number.toLocaleString()}+
            </motion.div>
            <div className="text-sm opacity-90">{f.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
