import { BsEnvelopePaper } from "react-icons/bs";

export function NewLetter() {
  return (
    <>
      <div className="bg-black pt-16 pb-16 flex items-center justify-center w-full flex-col">
        <BsEnvelopePaper className="w-16 h-16 mt-20 text-white" />
        <h1 className="text-lg sm:text-xl md:text-2xl  text-white font-semibold mt-10 tracking-widest">
          Your Travel Journey Starts Here
        </h1>
        <p className="text-white mt-3 text-xs sm:text-sm">
          Sign up and we will send you the latest news
        </p>
        <div className="w-full ">
          <input
            type="text"
            className="px-6 py-3.5 bg-white mt-8 w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] block mx-auto rounded-lg outline-none"
            placeholder="Email"
          />
          <button className="px-6 py-3.5 bg-blue-900  text-white hover:bg-blue-950 transition-all duration-200 mt-3 w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] block mx-auto rounded-lg outline-none">
            Suscribe
          </button>
        </div>
      </div>
    </>
  );
}
