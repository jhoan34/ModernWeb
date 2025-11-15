import { NewLetter } from "./NewLetter/newletter";
import { News } from "./News/news";
import { WhyChoose } from "./WhyChoose/WhyChoose";
import { Destination } from "./destination/destination";
import { Hero } from "./hero/Hero";
import { Hotel } from "./hotel/Hotel";
import { Reviews } from "./reviews/Reviews";

export default function HomeC() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Destination />
      <Hotel />
      <WhyChoose />
      <Reviews />
      <News />
      <NewLetter />
    </div>
  );
}
