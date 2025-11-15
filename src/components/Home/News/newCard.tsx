import Image from "next/image";

export function NewCard({
  image,
  date,
  title,
}: {
  image: string;
  date: string;
  title: string;
}) {
  return (
    <div>
      <div className="h-[300px]">
        <Image
          src={image}
          alt={title}
          width={300}
          height={300}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      {/**/}
      <h1 className="mt-6 text-lg text-gray-950 font-semibold hover:text-blue-950 transition-all duration-200 cursor-pointer">
        {title}
      </h1>
      <p className="text-sm text-gray-600">{date}</p>
    </div>
  );
}
