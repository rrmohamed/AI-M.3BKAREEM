import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { features } from './../../../data/feature';
import SectionTitle from "../../Ui/SectionTitle";
import { Fragment } from "react";

const Features = () => {

  return <>
    <section id="features" className="pt-16 sm:pt-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="w-full ">
        <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 lg:mb-20">
          {/* main title */}
          <SectionTitle className="mb-20 sm:mb-24 text-center" title="Your Complete Development" subTitle="Workflow" /> 
          <div className="space-y-14 sm:space-y-18 lg:space-y-24">
            {features.map((feature )=> <Fragment key={feature.title}>
              <div  className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 ${feature.imagePosition === "right"?"lg:flex-row-reverse":""} `}>
                {/* code side */}
                <div className="flex-1 w-full">
                  <div className="relative group">
                    <div className="relative bg-gray-900/50 rounded-xl backdrop-blur-sm sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-gray-700/50 group-hover:border-2 group-hover:border-blue-600/50 transition-all duration-300">
                    
                      {/* IDE */}
                      {/*polites */}
                      <div className="bg-black font-mono p-3 sm:p-4 text-xs sm:text-sm rounded-lg">
                          <div className=" flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4 ">
                            <div className="flex items-center space-x-1 sm:space-x-2">
                              <div className="rounded-full bg-red-500 w-2 h-2 sm:w-3 sm:h-3"></div>
                              <div className="rounded-full bg-yellow-500 w-2 h-2 sm:w-3 sm:h-3"></div>
                              <div className="rounded-full bg-green-500 w-2 h-2 sm:w-3 sm:h-3"></div>
                            </div>
                            <span className=" text-xs sm:text-sm text-gray-300"> {feature.title} </span>
                          </div>
                          <SyntaxHighlighter language="javascript" style={nightOwl} wrapLines={true} 
                            customStyle={{margin:0 , padding :0 ,  borderRadius :"8px" , fontSize:"0.75rem" , lineHeight : "1.4" ,backgroundColor:"black"}}>
                            { feature.codeSnippets }
                          </SyntaxHighlighter>
                      </div>
                    </div>
                    </div>
                </div>

                {/* text side */}
                <div className="flex-1 w-full">
                  <div className="">
                    <h1 className="text-4xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6  bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent"> {feature.title} </h1>
                    <p className="text-md sm:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8 animate-in duration-700 delay-200 leading-relaxed"> {feature.description} </p>
                  </div>
                </div>

              </div>
            </Fragment>)}
          </div>
        </div>
      </div>
    </section>
  </>
}
export default Features ;