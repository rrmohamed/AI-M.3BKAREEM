import { ArrowRight, ChevronDown, Play, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
// import { codeExamples, floatingCards } from './../../data/CodeExamples';
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { codeExamples, floatingCards } from './../../../data/CodeExamples';

const Hero = () => {

  const [mousePosition, setMousePosition] = useState({x:0 , y:0}) ;
  const [activeTab , setActiveTab] = useState("App.jsx") ;
  const currentFloatingCard = floatingCards[activeTab] ;

  useEffect(() => {
    function handleMoveMouse(e){
      // console.log(e.clientX , e.clientY)
      setMousePosition({x : e.clientX , y :e.clientY}) ;
    }
    window.addEventListener("mousemove" , handleMoveMouse) ;
    return ()=> window.removeEventListener("mousemove" , handleMoveMouse) ;
  }, [])
  
  return <>
    <section className="relative min-h-screen flex justify-center items-center overflow-hidden pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 ">
      {/* mouse animation */}
      <div className="absolute inset-0 opacity-30" style={{background :`radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px , rgba(59 , 130 , 246 ,0.15) , transparent 40%) `}}/>
      {/* circle top left animation */}
      <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse "/>
      {/* circle bottom right animation */}
      <div className="absolute bottom-20 right-4 w-64 sm:w-96 h-64 sm:h-96 rounded-full blur-3xl animate-pulse delay-1000  bg-cyan-500/10 "/>

      {/* hero content */}

  <div className="  max-w-7xl mx-auto relative w-full px-4 sm:px-6 lg:px-8">
    <div className="  max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center relative">
      {/* info side */}
      <div className=" text-center lg:text-left">
        <div className=" inline-flex items-center space-x-2 bg-blue-500/10 px-3 py-1.5 sm:px-4 sm:py-2 border border-blue-500/20 text-gray-200 rounded-full mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700">
          <Sparkles className="w-4 h-4 text-blue-500" />
          <span className="text-xs sm:text-sm text-blue-300"> Introducing M.3BKAREEM AI 2.0</span>
        </div>
        <h1 className="text-5xl font-semibold sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 animate-in duration-700 delay-100 leading-tight">
          <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2 ">Code Faster</span>
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent block mb-1 sm:mb-2 ">Build Better</span>
          <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2 ">With M.3BKAREEM AI</span>
        </h1>
        <p className="text-md sm:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8 animate-in duration-700 delay-200 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          Odit praesentium voluptatum aperiam soluta iste dicta
          corrupti, deserunt evenie 
        </p>
        <div className=" flex flex-col sm:flex-row justify-center items-center lg:justify-start gap-3 sm:gap-4 mb-8 animate-in duration-700 delay-300">
          <button className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-b from-blue-600 to-blue-400 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 cursor-pointer flex items-center justify-center space-x-2 ">
            <span>Start Coding Free</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <button className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-white/10 cursor-pointer flex items-center justify-center space-x-2">
            <div className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 duration-300 transition-colors">
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
            </div>
            <span>Watch Demo</span>
          </button>
        </div>
      </div>
      {/* code side */}
      <div className="relative order-2 w-full">
        <div className="relative bg-white/5 h-[390px] lg:h-[450px] rounded-xl backdrop-blur-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/10">
          <div className="bg-gradient-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-sm rounded-lg w-full h-full border border-white/5 overflow-hidden">
            <div className="flex justify-between items-center px-3 sm:px-4 py-2 sm:py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-t-lg">
            
              <div className=" flex items-center space-x-4">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="rounded-full bg-red-500 w-2 h-2 sm:w-3 sm:h-3"></div>
                  <div className="rounded-full bg-yellow-500 w-2 h-2 sm:w-3 sm:h-3"></div>
                  <div className="rounded-full bg-green-500 w-2 h-2 sm:w-3 sm:h-3"></div>
                </div>
                <span className=" text-xs sm:text-sm text-gray-300"> M.3BKAREEM AI</span>
              </div>
              <div className="">
                <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400"/>
              </div>

            </div>
            <div className=" my-3 relative h-full ">
              <div className=" flex space-x-1 sm:space-x-2 px-3 sm:px-4 overflow-x-auto">
                <button onClick={()=>setActiveTab("App.jsx")} className={`${activeTab==="App.jsx"?"bg-blue-500/30 text-white border-blue-400/20":"bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} text-xs sm:text-sm  backdrop-blur-sm px-3 py-2 sm:px-4 sm:py-3 rounded-t-lg border  whitespace-nowrap cursor-pointer transition-all duration-200`}>App.jsx</button>
                <button onClick={()=>setActiveTab("Hero.jsx")} className={`${activeTab==="Hero.jsx"?"bg-blue-500/30 text-white border-blue-400/20" :"bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} text-xs sm:text-sm  backdrop-blur-sm px-3 py-2 sm:px-4 sm:py-3 rounded-t-lg border  whitespace-nowrap cursor-pointer transition-all duration-200`}>Hero.jsx</button>
                <button onClick={()=>setActiveTab("Navbar.jsx")} className={`${activeTab==="Navbar.jsx"?"bg-blue-500/30 text-white border-blue-400/20" :"bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} text-xs sm:text-sm  backdrop-blur-sm px-3 py-2 sm:px-4 sm:py-3 rounded-t-lg border  whitespace-nowrap cursor-pointer transition-all duration-200`}>Navbar.jsx</button>
              </div>
              <div className=" mt-3">
                <SyntaxHighlighter language="javascript" style={nightOwl} 
                customStyle={{margin : 0 , padding : 0, borderRadius :"8px" , fontSize:"11px" , lineHeight : "1.4" , border: "solid 1px #3c3c3c" , width:"100%" ,backgroundColor:"black"}}>
                  {codeExamples[activeTab]}
                </SyntaxHighlighter>
              </div>
            </div>
          </div>
        </div>
        <div className={`hidden lg:block p-4 absolute bottom-4 right-4 transform translate-x-8 translate-y-8 rounded-lg w-72 backdrop-blur-sm border border-white/20 shadow-2xl ${currentFloatingCard.bgColor} `}>
          <div className="flex items-start space-y-3 flex-col">
            <div className=" flex items-center space-x-3">
              <span className={`${currentFloatingCard.iconColor} text-sm font-bold  `}>{currentFloatingCard.icon}</span>
              <div className={`${currentFloatingCard.iconColor} text-sm font-medium `}>{currentFloatingCard.title} </div>
            </div>
            <p  className={`${currentFloatingCard.contentColor} text-sm font-medium`}>{currentFloatingCard.content} </p>
          </div>
        </div>
      </div>
      </div>
  </div>
    </section>
  </>
}
export default Hero ;
