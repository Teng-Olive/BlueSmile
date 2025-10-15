import Image from "next/image";

export default function Testimonials() {
  const items = [
    { name: "Sarah K.", text: "Professional and kind. My kids love visiting!", img: "/people/alexandr-podvalny-tE7_jvK-_YU-unsplash.jpg" },
    { name: "James P.", text: "Whitening results were fantastic. Highly recommend.", img: "/people/bruno-rodrigues-279xIHymPYY-unsplash.jpg" },
    { name: "Amina D.", text: "Transparent pricing and great service.", img: "/people/filip-rankovic-grobgaard-9_1Y_IKP4tY-unsplash.jpg" },
    { name: "Jeremy A.", text: "Friendly staff and modern clinic. Great experience.", img: "/people/jeremy-alford-O13B7suRG4A-unsplash.jpg" },
    { name: "Usman Y.", text: "Fast appointment and excellent care.", img: "/people/usman-yousaf-pTrhfmj2jDA-unsplash.jpg" },
  ];
  return (
    <section id="testimonials" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-900">What Patients Say</h2>
        <p className="text-blue-700/80 mt-2">Real experiences from our community</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {items.map((t) => (
            <div key={t.name} className="border border-blue-100 rounded-lg p-6">
              <div className="flex items-center gap-3">
                {/* Use your own images in public/people */}
                <Image src={t.img} alt={t.name} width={48} height={48} className="rounded-full object-cover border" />
                <div>
                  <div className="font-semibold text-blue-800">{t.name}</div>
                  <div className="text-sm text-blue-700/80">Patient</div>
                </div>
              </div>
              <p className="mt-3 text-blue-800/90">“{t.text}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
