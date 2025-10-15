import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About | BlueSmile Family Dental",
  description:
    "Learn about BlueSmile Family Dental: our story, values, and team providing gentle, modern care in Douala Bonaberi.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Patient-First Care",
      desc: "We listen, explain, and tailor treatments to your needs and comfort.",
    },
    {
      title: "Modern & Safe",
      desc: "Up-to-date equipment and strict hygiene protocols for every visit.",
    },
    {
      title: "Transparent Pricing",
      desc: "Clear explanations and fair pricing with no surprises.",
    },
  ];

  const team = [
    { name: "Dr. Aïcha Mbappe", role: "Lead Dentist", img: "/people/alexandr-podvalny-tE7_jvK-_YU-unsplash.jpg" },
    { name: "Dr. Bruno N.", role: "Cosmetic Specialist", img: "/people/bruno-rodrigues-279xIHymPYY-unsplash.jpg" },
    { name: "Dr. Filip R.", role: "Pediatric Dentist", img: "/people/filip-rankovic-grobgaard-9_1Y_IKP4tY-unsplash.jpg" },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-700 to-blue-500 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-semibold leading-tight">About BlueSmile Family Dental</h1>
            <p className="mt-4 text-blue-50/90 max-w-prose">
              We’re a community-focused dental clinic in Douala Bonaberi committed to friendly, modern, and
              transparent care for the whole family.
            </p>
            <div className="mt-6">
              <Link href="#story" className="inline-flex items-center rounded bg-white/10 hover:bg-white/20 px-4 py-2">
                Our Story
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-blue-200/30 shadow-lg">
              <Image src="/dentist%20images/d-dental-office-yuTlQYeehHs-unsplash.jpg" alt="Our clinic" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-900">Our Story</h2>
            <p className="text-blue-800/90 mt-4 leading-relaxed">
              Founded with a simple promise—to make quality dentistry warm and accessible—BlueSmile has grown by
              earning the trust of families across Bonaberi. From the first hello to your follow‑up care, we keep
              things clear, gentle, and comfortable.
            </p>
            <p className="text-blue-800/90 mt-3 leading-relaxed">
              We combine friendly professionals with modern technology and take the time to explain treatments so you
              can make informed decisions with confidence.
            </p>
            <div className="mt-6">
              <Link href="/#appointment" className="inline-flex items-center rounded bg-blue-600 text-white px-4 py-2 hover:bg-blue-700">
                Book an Appointment
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-blue-100">
              <Image src="/dentist%20images/miguel-joya-ohYWfh1IR5U-unsplash.jpg" alt="Clinic" fill className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-blue-100">
              <Image src="/dentist%20images/ozkan-guner-YAxNCz8uY4Y-unsplash.jpg" alt="Equipment" fill className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-blue-100">
              <Image src="/dentist%20images/ozkan-guner-YAxNCz8uY4Y-unsplash%20(1).jpg" alt="Waiting area" fill className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-blue-100">
              <Image src="/dentist%20images/d-dental-office-yuTlQYeehHs-unsplash.jpg" alt="Team" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-blue-50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold text-blue-900">Our Values</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white border border-blue-100 rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-blue-800">{v.title}</h3>
                <p className="text-blue-700/80 mt-2 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold text-blue-900">Meet the Team</h2>
          <p className="text-blue-700/80 mt-2">Experienced, thoughtful, and dedicated to comfort</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {team.map((m) => (
              <div key={m.name} className="border border-blue-100 rounded-lg p-6">
                <div className="flex items-center gap-3">
                  <Image
                    src={m.img}
                    alt={m.name}
                    width={56}
                    height={56}
                    className="rounded-full object-cover border"
                  />
                  <div>
                    <div className="font-semibold text-blue-800">{m.name}</div>
                    <div className="text-sm text-blue-700/80">{m.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-semibold">Ready to smile with confidence?</h2>
          <p className="mt-2 text-blue-50/90">Book a convenient time and we’ll take care of the rest.</p>
          <div className="mt-6">
            <Link href="/#appointment" className="inline-flex items-center rounded bg-white text-blue-700 font-medium px-5 py-2 hover:bg-blue-50">
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      <div className="h-20" />
    </main>
  );
}
