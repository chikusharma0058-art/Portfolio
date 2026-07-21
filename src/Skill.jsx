import skillsImg from './assets/skills.png'
import "./App.css";

function Skill() {
  return (
   <>
<div
  className="md:h-65 h-30 bg-center bg-no-repeat bg-contain text-center relative mt-11 "
  style={{ backgroundImage: `url(${skillsImg})` }}
><h1 className='absolute top-[40%] left-[35%]  md:top-28 tracking-widest  md:left-[43%]  shadow font-serif text-green-500 text-[20px] sm:text-2xl md:text-4xl 2xl:text-5xl font-bold animate-bounce'>MY SKILLS</h1> 
</div>

<div className="lg:flex md:mx-35 md:gap-16 mx-5 ">
<div>
<div className=" md:w-100 lg:w-110  2xl:w-130  md:mt-3">
  <div className="flex justify-between text-lg">
    <label className="font-semibold">HTML</label>
    <span className="font-semibold">95%</span>
  </div>

  <progress
    className="progress w-full h-4 ml-3"
    max={100}
    value={95}
  ></progress>
</div>

<div className="md:w-100 lg:w-110  2xl:w-130 mt-3">
  <div className="flex justify-between text-lg">
    <label className="font-semibold">CSS</label>
    <span className="font-semibold">90%</span>
  </div>

  <progress
    className="progres w-full h-4 ml-3"
    max={100}
    value={90}
  ></progress>
</div>

<div className="md:w-100 lg:w-110  2xl:w-130 mt-3">
  <div className="flex justify-between text-lg">
    <label className="font-semibold">Tailwind Css</label>
    <span className="font-semibold">90%</span>
  </div>

  <progress
    className="pro w-full h-4 ml-3"
    max={100}
    value={90}
  ></progress>
</div>

<div className="md:w-100 lg:w-110  2xl:w-130 mt-3">
  <div className="flex justify-between text-lg">
    <label className="font-semibold">Bootstrap</label>
    <span className="font-semibold">87%</span>
  </div>

  <progress
    className="prog w-full h-4 ml-3"
    max={100}
    value={87}
  ></progress>
</div>
</div>

<div>
  <div className="md:w-100 lg:w-110  2xl:w-130 mt-3">
  <div className="flex justify-between text-lg">
    <label className="font-semibold">JavaScript</label>
    <span className="font-semibold">78%</span>
  </div>

  <progress
    className="javascript w-full h-4 ml-3"
    max={100}
    value={78}
  ></progress>
</div>

  <div className="md:w-100 lg:w-110 2xl:w-130 mt-3">
  <div className="flex justify-between text-lg">
    <label className="font-semibold">React Js</label>
    <span className="font-semibold">72%</span>
  </div>

  <progress
    className="react w-full h-4 ml-3"
    max={100}
    value={72}
  ></progress>
</div>
</div>

</div>
   </>
  )
}

export default Skill