/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:01:32
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { FadeIn } from "./motionPresets.jsx";

export default function Timeline() {
  const events = [
    { year: "2023", title: "Founded", text: "Born in Brooklyn — sneakerheads, DJs, and artists united." },
    { year: "2024", title: "Community Grows", text: "Pop-up events, collaborations, and streetwear dominance." },
    { year: "2025", title: "Digital Expansion", text: "Online drops go global — breaking records." },
  ];

  return (
    <section className="py-16 bg-bg">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <h2 className="text-3xl font-bold text-center mb-10">Our Story</h2>
        </FadeIn>
        <div className="relative border-l-2 border-primary/40 ml-6">
          {events.map((e, i) => (
            <FadeIn key={i} delay={i * 0.2}>
              <div className="mb-10 ml-4 relative">
                <div className="absolute w-4 h-4 bg-primary rounded-full -left-[9px] top-2"></div>
                <div className="bg-card p-4 rounded-xl shadow-surface">
                  <h3 className="text-lg font-semibold">
                    {e.year} — {e.title}
                  </h3>
                  <p className="text-muted text-sm mt-1">{e.text}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
