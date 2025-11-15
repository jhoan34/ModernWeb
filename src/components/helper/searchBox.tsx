import { IoFlagSharp } from "react-icons/io5";
import { FaCalendarWeek } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";

export function SearchBox() {
  return (
    <div className="bg-white rounded-lg p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-center justify-center gap-8 mt-4 sm:mt-12 w-[95%] sm:w-[80%]">
      <div className="flex items-center space-x-6">
        <IoFlagSharp className="w-6 h-6 text-blue-600" />
        <div>
          <p className="text-black text-lg font-medium mb-[0.2rem]">Location</p>
          <input
            type="text"
            placeholder="Where are you going"
            className="outline-none border-node placeholder:text-gray-800 text-black"
          />
        </div>
      </div>
      {/**/}
      <div className="flex items-center space-x-6">
        <FaCalendarWeek className="w-6 h-6 text-blue-600" />
        <div>
          <p className="text-black text-lg font-medium mb-[0.2rem">
            Start Date
          </p>
          <input
            type="date"
            className="outline-none border-node placeholder:text-gray-800 text-black"
          />
        </div>
      </div>
      {/*3*/}
      <div className="flex items-center space-x-6">
        <FaCalendarWeek className="w-6 h-6 text-blue-600" />
        <div>
          <p className="text-black text-lg font-medium mb-[0.2rem">End date</p>
          <input
            type="date"
            className="outline-none border-node placeholder:text-gray-800 text-black"
          />
        </div>
      </div>
      {/*4*/}
      <div className="flex items-center space-x-6">
        <FaUserGroup className="w-6 h-6 text-blue-600" />
        <div>
          <p className="text-black text-lg font-medium mb-[0.2rem">Guest</p>
          <p className="text-base font-normal"> 1 guest 1 room</p>
        </div>
      </div>
    </div>
  );
}
