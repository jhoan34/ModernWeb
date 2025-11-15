import Image from "next/image";

export function WhyChooseCard({
  image,
  title,
}: {
  image: string;
  title: string;
}) {
  return (
    <>
      <div>
        <Image
          src={image}
          alt={title}
          width={70}
          height={70}
          className="mx-auto"
        />
        <h1 className="text-center text-2xl  text-gray-900 font-medium  mt-6">
          {title}
        </h1>
        <p className="mt-2 text-center text-xs font-medium text-gray-700">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus
          tempore sunt voluptate perferendis nam nostrum nobis sapiente
          architecto fugit, perspiciatis, non quis sequi molestiae iusto dicta
          similique nemo deserunt. Enim?
        </p>
      </div>
    </>
  );
}
