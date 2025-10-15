export default function Footer() {
  return (
    <footer className="bg-white border-t border-blue-100">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-blue-700/80 flex items-center justify-between">
        <p>© {new Date().getFullYear()} BlueSmile Family Dental. All rights reserved.</p>
        <p className="hidden sm:block">Made with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
}
