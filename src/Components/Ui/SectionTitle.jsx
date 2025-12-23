
const SectionTitle = ({title , subTitle , className}) => {
  return <>
  
        <h2 className={` text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold ${className} `}>
          <span className="section-title relative inline-block mb-12  bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent"> {title} </span>
          <br />
          <span className="bg-gradient-to-r from-blue-400  to-cyan-400 bg-clip-text text-transparent"> {subTitle} </span>
        </h2>
  </>
}
export default SectionTitle ;
