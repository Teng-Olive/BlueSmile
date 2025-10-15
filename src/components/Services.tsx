export default function Services() {
  const items = [
    { title: "Checkup & Cleaning", desc: "Routine exams, x-rays, and professional cleaning for the whole family." },
    { title: "Cosmetic Dentistry", desc: "Whitening, veneers, and smile makeovers with natural results." },
    { title: "Pediatric Dentistry", desc: "Gentle care tailored for children with a friendly approach." },
    { title: "Restorative Care", desc: "Fillings, crowns, and implants using modern, durable materials." },
  ];
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-900">Our Services</h2>
        <p className="text-blue-700/80 mt-2">Expert treatments tailored to your needs</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((s) => (
            <div key={s.title} className="border border-blue-100 rounded-lg p-5 hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-blue-800">{s.title}</h3>
              <p className="text-sm text-blue-700/80 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
