export default function StickyCallBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pb-4">
        <a
          href="tel:+237650216011"
          className="block text-center w-full rounded-full bg-blue-700 text-white px-6 py-3 shadow-lg hover:bg-blue-800"
        >
          +237650216011 — call to make an appointment
        </a>
      </div>
    </div>
  );
}
