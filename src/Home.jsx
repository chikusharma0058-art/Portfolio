import image from './assets/mohit.jpg'
import { TypeAnimation } from "react-type-animation";

export default function Home() {
  return (
<div className='bg-[#ECFDF5] mt-20 flex-col lg:flex-row lg:gap-15   md:min-h-screen flex items-center justify-center'>
<div className="w-52 h-52 md:w-96 md:h-96 2xl:w-130 2xl:h-130 overflow-hidden rounded-full">
  <img
    src={image}
    alt=""
    className="w-full h-full object-cover"/>
</div>
<div className='leading-loose tracking-wider
md:mt-5 md:p-14  p-5'>
    <h5 className='text-2xl'>I'm</h5>
  <div className=''>
    <h1 className='text-3xl md:text-4xl 2xl:text-5xl'>Mohit Kumar Sharma</h1>
    <TypeAnimation 
    sequence={[
        "React Developer",
        2000,
        "Frontend Developer",
        2000,
        "FullStack Web Developer",
        2000,
    ]}
    // wrapper='span'
    speed={50}
    repeat={Infinity}
    className='text-3xl md:text-5xl 2xl:text-7xl text-green-500 font-semibold'
    >

    </TypeAnimation>
    <br />
    <a href="tel:+917073830058">
      <button className='bg-transparent hover:bg-blue-600 border-1 border-gray-500  px-7 mt-3 py-1 rounded-[50px]'>Contact Me</button>
    </a>
    </div>  
</div>

</div>
  )
}



