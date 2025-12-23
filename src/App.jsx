
import Navbar from './Components/Common/Navbar/Navbar';
import Hero from './Components/Sections/Hero/Hero';
import Features from './Components/Sections/Features/Features';
import Pricing from './Components/Sections/Pricing/Pricing';
import Testimonials from './Components/Sections/Testimonials/Testimonials';
import Footer from './Components/Common/Footer/Footer';

function App() {

  return (
    <>
      <div className='min-h-screen bg-slate-950 text-white overflow-hidden'>

        <Navbar/>
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <Footer  />

      </div>
    </>
  )
}
export default App ;
