import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const ScrollButtons = () => {
//   const scrollUp = () => {
//     window.scrollBy({
//       top: -window.innerHeight,
//       behavior: "smooth",
//     });
//   };

//   const scrollDown = () => {
//     window.scrollBy({
//       top: window.innerHeight,
//       behavior: "smooth",
//     });
//   };

const scrollUp = () => {
    window.scrollBy({
        top : -window.innerHeight,
        behavior: "smooth"
        
    })
} 

const scrollDown = () => {
    window.scrollBy({
        top : window.innerHeight,
        behavior : "smooth"
    })
}

  return (
    <div className="fixed bottom-6 right-1 md:right-3 flex flex-col gap-3 z-50">
      {/* Up */}
      <button
        onClick={scrollUp}
        className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg hover:bg-green-600 transition"
      >
        <FaArrowUp />
      </button>

      {/* Down */}
      <button
        onClick={scrollDown}
        className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg hover:bg-green-600 transition"
      >
        <FaArrowDown />
      </button>
    </div>
  );
};

export default ScrollButtons;