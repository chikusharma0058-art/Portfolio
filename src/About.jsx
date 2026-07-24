import image from "./assets/mohit.jpg";

function About() {
  return (
    <>
  <h1 className="text-center text-2xl md:text-4xl 2xl:text-6xl font-bold text-green-500 mt-5 font-serif   animate-bounce">About Me</h1>
    <div className="flex items-center flex-col lg:flex-row rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-500">

      {/* Image */}
      <div className="w-full md:w-1/2  p-6 2xl:p-0">
        <img
          src={image}
          alt="Mohit"
          className="md:w-[60%] 2xl:w-[62%]  w-auto mx-auto  h-70 object-cover 2xl:rounded-xl rounded-2xl"
        />
      </div>

      {/* Text */}
      <div className="w-full md:mx-3 lg:mx-0 lg:w-1/2 p-6 2xl:p-2 2xl:mt-5">
        <h1 className="text-2xl md:text-4xl 2xl:text-5xl font-semibold md:font-bold">Frontend Developer</h1>

        <p className="md:text-[17px] mt-5 2xl:text-2xl leading-8 text-justify  lg:text-start">
          I'm a Frontend Developer skilled in React.js, JavaScript,
          HTML, CSS, and Tailwind CSS. I enjoy building responsive,
          user-friendly, and modern web applications with clean and
          efficient code. I'm eager to learn new technologies and
          contribute to real-world projects.
        </p>

        <div className="md:text-[17px] grid grid-cols-1 md:grid-cols-2 gap-6 2xl:gap-3 2xl:text-[20px] mt-8 leading-9">
          <div>
            <p><b>Name:</b> Mohit Kumar Sharma</p>
            <p><b>Degree:</b> Bachelor of Arts (BA) & Post Graduate Diploma in Computer Applications (PGDCA)</p>
            <p><b>Diploma:</b> Website Development (6 Months)</p>
            <p><b>Phone:</b> +91 7073830058</p>
          </div>

          <div>
            <p><b>Date of Birth:</b> 13 June 2005</p>
            <p><b>Experience:</b> 6 Months</p>
            <p><b>Email:</b> sharmam41313@gmail.com</p>
          </div>
        </div>
      </div>

    </div>
      </>
  );
}

export default About;