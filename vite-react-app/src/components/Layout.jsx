import Navbar from './NavBar';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow px-6 py-8 bg-gray-50">
        {children}
      </main>
      <Footer />
    </div>
  );
}