export default function ContactMap() {
  const address = "Douala Bonaberi,rail 020487";
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  return (
    <section id="contact" className="bg-blue-50">
      <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-blue-900">Find Us</h2>
          <p className="text-blue-700/80 mt-2">{address}</p>
          <div className="mt-4 text-sm text-blue-700/80">
            <p>Phone: <a href="tel:+237650216011" className="text-blue-700 underline">+237650216011</a></p>
            <p>Email: <a href="mailto:teng@brigelabs.tech" className="text-blue-700 underline">teng@brigelabs.tech</a></p>
          </div>
        </div>
        <div className="rounded-lg overflow-hidden border border-blue-100 shadow-sm h-[320px]">
          <iframe
            title="Map"
            src={mapSrc}
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
