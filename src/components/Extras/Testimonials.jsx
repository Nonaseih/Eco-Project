/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:01:54
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { StaggerContainer, FadeChild } from "./motionPresets.jsx";

const testimonials = [
  { name: "Jay Carter", role: "Collector", text: "Smooth checkout, fast delivery — my #1 store." },
  { name: "Ari Banks", role: "DJ", text: "NonaSie isn’t just kicks — it’s culture." },
  { name: "Mina L.", role: "Photographer", text: "Everything feels exclusive yet authentic." },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-card to-bg">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">What Our Crew Says</h2>
        <StaggerContainer>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeChild key={i}>
                <div className="bg-card p-6 rounded-xl shadow-surface hover:-translate-y-1 transition">
                  <p className="text-muted italic mb-4">“{t.text}”</p>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted">{t.role}</div>
                </div>
              </FadeChild>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
