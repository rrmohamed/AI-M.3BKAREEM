import { Brain, MenuIcon, X } from "lucide-react";
import { useState } from "react";


const Navbar = () => {

  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false) ;

  return <>

  <nav className="fixed top-0 z-50 w-full transition-all duration-1000 bg-slate-950/20 backdrop-blur-sm ">
    <div className="max-w-7xl m-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
        {/* nav logo */}
        <div className="logo flex items-center justify-between space-x-2 group cursor-pointer">
          <Brain className="text-blue-400 lg:h-8 lg:w-8 font-bold " />
          <p className="font-bold text-xl sm:text-2xl md:text-3xl">
            <span className="text-white ">M.</span>
            <span className="text-blue-400 ">3BKAREEM</span>
          </p>
        </div>
        {/* nav links */}
        <ul className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <li><a href="#features" className="text-gray-200 hover:text-white text-sm lg:text-base"> Features </a></li>
          <li><a href="#pricing" className="text-gray-200 hover:text-white text-sm lg:text-base"> Pricing </a></li>
          <li><a href="#testimonials" className="text-gray-200 hover:text-white text-sm lg:text-base"> Testimonials </a></li>
        </ul>
        {/* menu btn */}
        <button onClick={()=>setMobileMenuIsOpen(!mobileMenuIsOpen)} className="md:hidden text-gray-200 hover:text-white cursor-pointer">
          {mobileMenuIsOpen? <X />:  <MenuIcon />}
        </button>
        
        {/* menu btn */}
      </div>
        {
          mobileMenuIsOpen? <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 rounded-b-md animate-in slide-in-from-top duration-300 ">
                  <ul className="space-y-1 sm:space-y-2 px-2 py-1.5  ">
                    <li className=""><a href="#features" className="transition-all duration-300 text-gray-200  text-sm lg:text-base block p-2 rounded-sm hover:bg-gray-200 hover:text-blue-400" onClick={()=>setMobileMenuIsOpen(false)}> Features </a></li>
                    <li className=""><a href="#pricing" className="transition-all duration-300 text-gray-200  text-sm lg:text-base block p-2 rounded-sm hover:bg-gray-200 hover:text-blue-400" onClick={()=>setMobileMenuIsOpen(false)}> Pricing </a></li>
                    <li className=""><a href="#testimonials" className="transition-all duration-300 text-gray-200  text-sm lg:text-base block p-2 rounded-sm hover:bg-gray-200 hover:text-blue-400" onClick={()=>setMobileMenuIsOpen(false)}> Testimonials </a></li>
                  </ul>
          </div>:""
        }
    </div>
  </nav>
  
  </>
}

export default Navbar ;

