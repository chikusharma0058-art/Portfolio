import { FaCode } from "react-icons/fa";
import { MdOutlineDevices } from "react-icons/md";
import { FiLink, FiZap } from "react-icons/fi";
import serviceImage from './assets/service.png'


function Service() {
  return (
    <>
      <div
        className="md:h-65 h-30 bg-center  bg-repeat bg-contain md:bg-cover  relative"
        style={{ backgroundImage: `url(${serviceImage})` }}
      >
        <h1 className="animate-bounce absolute top-[40%] left-[24%] sm:left-[36%]  md:top-28 tracking-widest  lg:left-[43%] shadow font-serif text-green-500 text-[23px] sm:text-2xl md:text-4xl 2xl:text-5xl font-bold">
          MY SERVICES
        </h1>
      </div>

<section className="grid grid-cols-1 lg:grid-cols-2 gap-7 mx-7 ">
     <div className="mb-7 shadow rounded-3xl p-3 hover:translate-1 ease-in-out hover:scale-105 duration-1000">
        <p className="flex gap-2 sm:gap-4 mb-3">
     <FaCode className="text-white sm:h-10 sm:w-10 2xl:w-13 2xl:h-13 h-8 w-8 p-2 bg-green-500 rounded-full" /><span className="text-gray-750 font-semibold text-[18px] sm:text-3xl 2xl:text-4xl">Frontend Development</span></p>
     <p className="text-justify text-[16px] sm:text-[18px] 2xl:text-2xl tracking-loose">I build modern, responsive, and user-friendly web applications using React.js, JavaScript, HTML, and CSS. My focus is on creating clean, reusable, and maintainable code while delivering fast performance, seamless user experiences, and interfaces that work smoothly across desktops, tablets, and mobile devices.</p>
      </div>
     <div className="mb-7 shadow rounded-3xl p-3 hover:translate-1 ease-in-out
                hover:scale-105 duration-1000">
        <p className="flex gap-2 sm:gap-4 mb-3">
     <MdOutlineDevices className="text-white 2xl:w-13 2xl:h-13 sm:h-10 sm:w-10 h-8 w-8 p-2 bg-green-500 rounded-full" />
     <span className="text-gray-750 font-semibold text-[18px] sm:text-3xl 2xl:text-4xl">Responsive UI Design</span></p>
     <p className="text-justify text-[16px] sm:text-[18px] 2xl:text-2xl tracking-loose">I design responsive, visually appealing, and user-focused interfaces that provide a seamless experience across desktops, tablets, and mobile devices. Using modern CSS techniques and best practices, I create layouts that are clean, accessible, and optimized for performance, ensuring consistency across different screen sizes and browsers.</p>
      </div>
      </section>
      <section className="grid grid:cols-1 lg:grid-cols-2 gap-7 mx-7 ">
     <div className="shadow rounded-3xl p-3 hover:translate-x-[10px] ease-in-out
                hover:scale-105 duration-1000">
        <p className="flex gap-2 sm:gap-4 mb-3">
     <FiLink className="text-white sm:h-10 sm:w-10 2xl:w-13 2xl:h-13 h-8 w-8 p-2 bg-green-500 rounded-full" />
     <span className="text-gray-750 font-semibold text-[18px] sm:text-3xl 2xl:text-4xl">API Integration</span></p>
     <p className="text-justify text-[16px] sm:text-[18px] 2xl:text-2xl tracking-loose">I integrate REST APIs into React applications to fetch, display, and manage dynamic data efficiently. By ensuring smooth communication between the frontend and backend, I build interactive, scalable, and high-performing web applications with a seamless user experience.</p>
      </div>
     <div className="shadow p-3 rounded-3xl hover:translate-x-[-10px] ease-in-out
                hover:scale-105 duration-1000">
        <p className="flex gap-2 sm:gap-4 mb-3">
          <FiZap className="text-white sm:h-10 sm:w-10 2xl:w-13 2xl:h-13 h-8 w-8 p-2 bg-green-500 rounded-full" />
     <span className="text-gray-750 font-semibold text-[16px] sm:text-3xl 2xl:text-4xl">Performance Optimization</span></p>
     <p className="text-justify text-[16px] sm:text-[18px] 2xl:text-2xl tracking-loose">I optimize web applications for speed, efficiency, and a smooth user experience by improving code structure, reducing load times, and using reusable React components. My focus is on delivering fast, responsive, and reliable applications that perform consistently across different devices and browsers.</p>
      </div>
</section>
   
    </>
  );
}

export default Service;