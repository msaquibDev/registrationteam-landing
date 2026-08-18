import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
      </main>
      <Footer />
    </div>
  );
}

export default App;
