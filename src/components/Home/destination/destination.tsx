import { SectionHeading } from "@/components/helper/sectionHeading";
import { DestinationSlider } from "./destinationSlider";

export function Destination() {
  return (
    <div className="pt-20 pb-20 bg-white">
      <SectionHeading heading="Exploring Popular Destination" />
      {/**/}
      <div className="mt-14 w-[80%] mx-auto">
        <DestinationSlider />
      </div>
    </div>
  );
}
