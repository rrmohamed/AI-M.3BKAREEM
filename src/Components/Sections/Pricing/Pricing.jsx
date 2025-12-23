import { Fragment } from "react";

import SectionTitle from "../../Ui/SectionTitle";
import { plans } from './../../../data/pricing';
import { Check, Star } from "lucide-react";


const Pricing = () => {
  return <>
  
  <section id="pricing" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">

    <div className="w-full  ">
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 lg:mb-20">
        {/* title */}
        <SectionTitle className={`mb-8 sm:mb-10 text-center`} title="Simple Transparent" subTitle="Pricing Plans" /> 
        <div className=" flex justify-center text-center mb-16 sm:mb-20">
          <p className=" text-base sm:text-lg text-gray-400 max-w-2xl  lg:mx-0 mb-6 sm:mb-8 animate-in duration-700 delay-200 leading-relaxed">Choose the perfect plans for your needs. All plans include a 14-day free trial .</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan , key)=> <Fragment key={key}>
            <div className={`relative bg-slate-900/50 backdrop-blur-sm border rounded-xl sm:rounded-2xl p-6 sm:p-8 transition-all duration-300 overflow-visible group flex flex-col justify-between h-full
               ${plan.mostPopular ?" border-blue-500 shadow-2xl shadow-blue-500/20 lg:scale-105":"border-slate-800 hover:border-slate-700"}`}> 
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-full group-hover:translate-0 pointer-events-none rounded-xl"/>
                {plan.mostPopular?
                <div className="absolute -top-2 left-1/2 transform -translate-1/2 z-10 ">
                  <div className="flex items-center justify-center space-x-1 px-3 sm:px-4 py-1 sm:py-1.5 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-white"/>
                    <p>Most Popular</p>
                  </div>
                </div>:""}
                <div>
                  <div className=" text-center">
                    <h1 className="text-xl sm:text-2xl font-bold mb-4"> {plan.name} </h1>
                    <p className=" text-xs sm:text-sm text-gray-400  mb-3 sm:mb-4 animate-in duration-700 delay-200 leading-relaxed"> {plan.description} </p>
                    <div>
                      <span className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent"> {plan.price} </span>
                      <span className="text-sm sm:text-base text-gray-400"> /Monthly </span>
                    </div>
                  </div>
                <ul className=" flex-shrink-0 mt-5 sm:mt-8 space-y-3 sm:space-y-4 flex-row mb-6 sm:mb-8">
                  {plan.features.map((feature , key )=> <Fragment key={key}>
                    <li className="flex justify-start items-center space-x-2 sm:space-x-3">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-500/20 flex justify-center items-center">
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400"/>
                      </div>
                      <p className="text-gray-300 text-sm sm:text-base"> {feature} </p>
                    </li>
                  </Fragment>)}
                </ul>
                </div>
                <button className={`w-full py-2.5 sm:py-3 px-4 font-semibold rounded-lg  text-sm sm:text-base cursor-pointer
                  ${plan.mostPopular?
                  "bg-gradient-to-b from-blue-600 to-blue-400 transition-all duration-300 hover:scale-105 "
                  :"bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/10 "}`}> Get Started </button>
            </div>
          </Fragment>)}
        </div>
      </div>
    </div>

  </section>

  </>
}

export default Pricing ;
