type Prop = {
  heading: string;
};
export function SectionHeading({ heading }: Prop) {
  return (
    <div className="w-[80%] mx-auto">
      <h1 className="text-xl sm:text-3xl text-blue-950 font-bold">{heading}</h1>
      <p className="mt-2 text-gray-700 sm:text-base text-sm font-medium">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero nihil
        distinctio debitis, esse illum, amet optio numquam fuga, autem doloribus
        aut molestias explicabo facilis dolore quos impedit. Nesciunt, neque
        hic.
      </p>
    </div>
  );
}
