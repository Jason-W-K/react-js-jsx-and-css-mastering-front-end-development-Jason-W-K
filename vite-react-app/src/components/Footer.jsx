export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 px-6 py-4 mt-8 border-t text-sm flex justify-between items-center">
      <p>&copy; {new Date().getFullYear()} MyApp. All rights reserved.</p>
      <ul className="flex gap-4">
        <li><a href="#" className="hover:underline">Privacy</a></li>
        <li><a href="#" className="hover:underline">Terms</a></li>
        <li><a href="#" className="hover:underline">Contact</a></li>
      </ul>
    </footer>
  );
}