export default function Pricing() {
  const plans = [
    { name: "Basic Checkup", price: "$49", includes: ["Exam & X-Rays", "Standard Cleaning"] },
    { name: "Whitening", price: "$199", includes: ["In-office Whitening", "Aftercare Kit"] },
    { name: "Family Plan", price: "$299", includes: ["2 Adults + 2 Kids", "Checkups & Cleanings"] },
  ];
  return (
    <section id="pricing" className="bg-blue-50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-900">Transparent Pricing</h2>
        <p className="text-blue-700/80 mt-2">Quality care at fair prices</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div key={p.name} className="bg-white border border-blue-100 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-blue-800">{p.name}</h3>
              <div className="text-3xl font-bold text-blue-700 mt-2">{p.price}</div>
              <ul className="mt-4 space-y-1 text-sm text-blue-700/80 list-disc list-inside">
                {p.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <a href="#appointment" className="mt-6 inline-flex items-center justify-center w-full rounded bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700">Book now</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
