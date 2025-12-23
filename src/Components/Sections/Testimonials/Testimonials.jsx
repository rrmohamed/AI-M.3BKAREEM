import { Fragment } from "react";
import { testimonials } from "../../../data/Testimonials";
import SectionTitle from "../../Ui/SectionTitle";

const Testimonials = () => {
  return <>  
  <section id="pricing" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
    <div className="w-full  ">
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 lg:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* left side */}
          <div>
            {/* title */}
            <SectionTitle className={`mb-8 sm:mb-10 text-center lg:text-left`} title="What developers are saying about us"  /> 
            <div className=" flex justify-center text-center mb-16 sm:mb-20">
              <p className=" text-base sm:text-lg text-gray-400 max-w-2xl  lg:mx-0 mb-6 sm:mb-8 animate-in duration-700 delay-200 leading-relaxed">
                Every thing you need to build, test, and deploy applications with AI-Powered development tools.
              </p>
            </div>
          </div>

          {/* right side */}
          <div className="space-y-6">
            {testimonials.map((testimonial , key)=> <Fragment  key={key}>
              <div className="bg-slate-900/50 p-4 sm:p-5 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl">
                <div className="flex justify-start space-x-3 sm:space-x-4">
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">"</p>
                  <div className="">
                    <div className="text-base sm:text-lg text-gray-400 max-w-2xl  lg:mx-0 mb-6 sm:mb-8 animate-in duration-700 delay-200 leading-relaxed"> 
                      {testimonial.content} 
                    </div>
                    <div className=" flex space-x-4 sm:space-x-5 items-center">
                      <img src={testimonial.image} className="rounded-full w-10 h-10 sm:w-12 sm:h-12 object-cover" alt={testimonial.name} />
                      <div className=" ">
                        <h3 className="text-white font-semibold text-sm sm:text-base"> {testimonial.name} </h3>
                        <h6 className="text-xs sm:text-sm text-gray-400"> {testimonial.rol} </h6>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Fragment>)}
          </div>
        </div>
      </div>
    </div>
  </section>
  </>
}
export default Testimonials ;
