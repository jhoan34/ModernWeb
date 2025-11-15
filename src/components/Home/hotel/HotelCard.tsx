import Image from "next/image";
import { FaHeart } from "react-icons/fa";

type Props = {
  id: number;
  image: string;
  name: string;
  location: string;
  rating: number;
  reviews: string;
  price: string;
};

interface Rp {
  hotel: Props;
}

export function HotelCard({ hotel }: Rp) {
  const { id, image, name, location, rating, reviews, price } = hotel;

  return (
    <div>
      <div className="relative h-[300px] w-full rounded-lg cursor-pointer group overflow-hidden">
        <div className="absolute top-4 right-4 z-20 w-8 h-8 bg-white rounded-full text-black flex items-center justify-center flex-col">
          <FaHeart className="w-5 h-5" />
        </div>
        {/**/}
        <div className="absolute inset-0 bg-black opacity-20 z-10"></div>
        <Image
          src={image}
          alt={name}
          width={500}
          height={500}
          className="overflow-hidden h-full w-full transition-all duration-300 object-cover group-hover:scale-110 "
        />
      </div>
      {/**/}
      <div>
        <h1 className="mt-4 text-lg font-semibold text-blue-950 hover:text-black cursor-pointer transition-all duration-200">
          {name}
        </h1>
        <p className="text-sm text-gray-600 mt-3 font-medium mb-6">
          {location}
        </p>
      </div>
      {/**/}
      <div className="flex items-center space-x-2">
        <div className="px-2 py-2 bg-blue-800 rounded-md font-bold text-white text-xs">
          {rating}
        </div>
        <p className="text-sm text-gray-800 font-medium">Exceptional</p>
        <p className="text-sm text-gray-800 font-bold">{reviews} Reviews </p>
      </div>
      <p className="mt-3 text-gray-700 font-medium">
        Starting from{" "}
        <span className="text-blue-600 font-bold">US${price}</span>
      </p>
    </div>
  );
}
