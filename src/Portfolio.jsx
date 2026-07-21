import gallery from './assets/gallery1.png'
import movie from './assets/movie.png'
import myPortfolio from './assets/myPortfolio.png'
import todo from './assets/todo.png'
import last from './assets/last.png'

function Portfolio() {
  return (
   <>
   <div
     className="md:h-60 h-30 bg-center bg-no-repeat bg-contain text-center relative mt-5 "
     style={{ backgroundImage: `url(${gallery})` }}
   ><h1 className='animate-bounce absolute top-[40%] left-[35%]  md:top-28 tracking-widest  md:left-[38%]  shadow font-serif text-green-500 text-[20px] sm:text-2xl md:text-4xl 2xl:text-5xl font-bold'>MY PORTFOLIO</h1> 
   </div>
<aside className='text-center mt-[-5px]'>   <q>creating Tomorrow Dreams, Today. Explore My Portfolio of Innovative Projects!</q></aside>

<section className='grid lg:grid-cols-4 gap-5 mx-9 mt-5 mb-8'>
  <div className='rounded-2xl shadow-xl p-3 hover:scale-90 duration-1000'>
    <img className='rounded-t-2xl' src={myPortfolio} alt="" />
    <p className='text-justify text-[20px] md:text-[17px]'>A modern and responsive portfolio website built using React, Tailwind CSS, and JavaScript. It showcases my skills, projects, and contact details with a clean user interface, smooth navigation, reusable components, and a fully responsive design optimized for all screen sizes.</p>
  </div>
  <div className='rounded-2xl shadow-xl p-3 hover:scale-90 duration-1000'>
    <img className='rounded-t-2xl' src={movie} alt="" />
    <p className='text-justify text-[20px] md:text-[17px]'>A dynamic movie tracking application built with React, Tailwind CSS, and JavaScript. It integrates a movie API to search, explore, and display trending films in real time while providing a responsive interface, smooth navigation, and an engaging user experience.</p>
  </div>
  <div className='rounded-2xl shadow-xl p-3 hover:scale-90 duration-1000'>
    <img  className='rounded-t-2xl' src={todo} alt="" />
    <p className='text-justify text-[20px] md:text-[17px]'>A responsive task management application developed with React, Tailwind CSS, and JavaScript. It allows users to add, edit, delete, and manage daily tasks efficiently using reusable components, interactive features, and a clean interface for a seamless user experience.</p>
  </div>
  <div className='rounded-2xl shadow-xl p-3 hover:scale-90 duration-1000'>
    <img className='rounded-t-2xl'  src={last} alt="" />
    <p className='text-justify text-[20px] md:text-[17px]'>A real-time code editor built with React, JavaScript, HTML, and CSS that allows users to write, edit, and preview code instantly. It provides a clean, responsive interface with live updates, making it an interactive platform for practicing and testing front-end development skills.</p>
  </div>
</section>
   </>
  )
}

export default Portfolio