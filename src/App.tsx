import gsap from "gsap"
import { ScrollTrigger } from "gsap/all";
import Navbar from "./sections/navbar";
import Hero from "./sections/hero";
import FirstVideo from "./sections/first-video";
import Jason from "./sections/jason";
import SecondVideo from "./sections/second-video";
import Lucia from "./sections/lucia";

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <FirstVideo />
      <Jason />
      <SecondVideo />
      <Lucia />
    </main>
  )
}

export default App
