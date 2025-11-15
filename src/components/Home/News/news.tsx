import { SectionHeading } from "@/components/helper/sectionHeading";
import { NewCard } from "./newCard";

export function News() {
  return (
    <>
      <div className="pt-16 pb-24 bg-white">
        <SectionHeading heading="Travel News For You" />
        <div className="w-[80%] mx-auto grid grid-cols1 md:grid-cols2 lg:grid-cols-3 xl:grid-cols-4 gap-10 items-center mt-20">
          <div>
            <NewCard
              image="/images/n1.jpg"
              title="Top 10 place to visit in Australia"
              date="15 November 2024"
            />
          </div>
          <div>
            <NewCard
              image="/images/n2.jpg"
              title="Top 10 place to visit in Bangladesh"
              date="25 November 2024"
            />
          </div>{" "}
          <div>
            <NewCard
              image="/images/n3.jpg"
              title="Top 10 place to visit in Pakistan"
              date="22 November 2024"
            />
          </div>{" "}
          <div>
            <NewCard
              image="/images/n4.jpg"
              title="Top 10 place to visit in New Zealand"
              date="5 November 2024"
            />
          </div>
        </div>
      </div>
    </>
  );
}
