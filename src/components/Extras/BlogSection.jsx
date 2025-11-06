/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 15:49:48
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
const posts = [
  {
    title: "The Rise of Street Culture in 2025",
    excerpt:
      "From underground art to NFT drops — how the culture continues to shape our brand identity.",
    img: "https://picsum.photos/seed/street/600/400",
  },
  {
    title: "Top 5 Sneaker Collabs You Missed",
    excerpt:
      "Our list of the rarest sneaker collaborations that defined this year’s hype.",
    img: "https://picsum.photos/seed/kicks/600/400",
  },
  {
    title: "Behind the Design: NonaSie ‘Origins’",
    excerpt:
      "We talk design process, inspirations, and the craft behind our signature streetwear line.",
    img: "https://picsum.photos/seed/fashion/600/400",
  },
];

export default function BlogSection() {
  return (
    <section className="py-20 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">From the Blog</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <div
              key={i}
              className="bg-card rounded-xl shadow-surface overflow-hidden hover:-translate-y-1 transition"
            >
              <img src={p.img} alt={p.title} className="w-full h-44 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
                <p className="text-muted text-sm mb-2">{p.excerpt}</p>
                <a
                  href="#"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  Read more →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
