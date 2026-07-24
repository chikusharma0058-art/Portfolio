import gallery from "./assets/gallery1.png";
import movie from "./assets/movie.png";
import myPortfolio from "./assets/myPortfolio.png";
import todo from "./assets/todo.png";
import last from "./assets/last.png";

function Portfolio() {
  return (
    <>
      {/* Heading */}
      <div
        className="md:h-60 h-30 bg-center bg-no-repeat bg-contain text-center relative mt-5"
        style={{ backgroundImage: `url(${gallery})` }}
      >
        <h1 className="absolute top-[40%] left-[12%] sm:left-[22%] md:left-[38%] md:top-28 text-2xl md:text-4xl 2xl:text-5xl font-bold text-green-500 font-serif tracking-widest animate-bounce">
          MY PORTFOLIO
        </h1>
      </div>

      <aside className="text-center px-4 mb-8">
        <q>
          Creating Tomorrow's Dreams, Today. Explore My Portfolio of Innovative
          Projects!
        </q>
      </aside>

      {/* Portfolio Cards */}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-5 md:px-10 mb-10">

        {/* Card 1 */}

        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">

          <img
            src={myPortfolio}
            alt="Portfolio"
            className="w-full h-52 object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="p-4">

            <h2 className="text-xl font-bold text-green-600 mb-2">
              Portfolio Website
            </h2>

            <p className="text-gray-700 text-[15px] md:text-[16px] leading-7">
              A modern and responsive portfolio website built using React,
              Tailwind CSS, and JavaScript. It showcases my skills, projects,
              and contact details with a clean interface.
            </p>

          </div>

        </div>

        {/* Card 2 */}

        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">

          <img
            src={movie}
            alt="Movie App"
            className="w-full h-52 object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="p-4">

            <h2 className="text-xl font-bold text-green-600 mb-2">
              Movie App
            </h2>

            <p className="text-gray-700 text-[15px] md:text-[16px] leading-7">
              A dynamic movie application built with React and Tailwind CSS.
              Users can search movies, explore trending films, and enjoy a
              responsive user experience.
            </p>

          </div>

        </div>

        {/* Card 3 */}

        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">

          <img
            src={todo}
            alt="Todo App"
            className="w-full h-52 object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="p-4">

            <h2 className="text-xl font-bold text-green-600 mb-2">
              Todo App
            </h2>

            <p className="text-gray-700 text-[15px] md:text-[16px] leading-7">
              A responsive task management application using React and Tailwind
              CSS with add, edit, delete, and task management features.
            </p>

          </div>

        </div>

        {/* Card 4 */}

        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">

          <img
            src={last}
            alt="Code Editor"
            className="w-full h-52 object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="p-4">

            <h2 className="text-xl font-bold text-green-600 mb-2">
              Code Editor
            </h2>

            <p className="text-gray-700 text-[15px] md:text-[16px] leading-7">
              A real-time code editor built with React and JavaScript that lets
              users write, edit, and preview HTML, CSS, and JavaScript instantly.
            </p>

          </div>

        </div>

      </section>
    </>
  );
}

export default Portfolio;