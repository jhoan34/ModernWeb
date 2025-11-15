import { SectionHeading } from "@/components/helper/sectionHeading";
import { hotelsData } from "@/data/data";
import { HotelCard } from "./HotelCard";

export function Hotel() {
  return (
    <div className="pt-20 pb-20">
      {/**/}
      <SectionHeading heading="Recomend Hotels" />
      <div className="w-[80%] mx-auto grid grid-cols1 md:grid-cols2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-center mt-16">
        {/**/}
        {hotelsData.map((item) => (
          <div key={item.id}>
            <HotelCard hotel={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
