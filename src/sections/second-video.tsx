import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const SecondVideo = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useGSAP(() => {
    const video = videoRef.current;

    gsap.set(".lucia", { marginTop: "-60vh", opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".lucia",
        start: "top top",
        end: "+=300% top",
        scrub: 2,
        pin: true,
        onEnter: () => video?.play(),
        onLeave: () => video?.pause(),
        onEnterBack: () => video?.play(),
        onLeaveBack: () => video?.pause(),
      },
    });

    tl.to(".lucia", { opacity: 1, duration: 1, ease: "power1.inOut" });
    tl.to(".lucia", { opacity: 0, duration: 1, ease: "power1.inOut" });
  });

  return (
    <section className="lucia">
      <div className="h-dvh">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          src="/videos/output2.webm"
          className="size-full object-cover second-vd"
          style={{ objectPosition: "15% 0%" }}
        />
      </div>
    </section>
  );
};

export default SecondVideo;
