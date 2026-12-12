import { Canvas } from "@react-three/fiber";
import ContactCard from "../ui/ContactCard";
import { Suspense } from "react";
import "./About.css";
import { useIsMobile } from "../../hooks/useIsMobile";
import { useIsOnScreen } from "../../hooks/useOnScreen";

interface AboutProps {
  className: string;
}

function About({ className }: AboutProps) {
  const isMobile = useIsMobile();
  const { ref, isOnScreen } = useIsOnScreen<HTMLDivElement>();
  const scale = isMobile ? 0.28 : 0.18;

  function handleClick() {
    window.location.href = "/contact";
  }

  return (
    <>
      <section id="about" className={`section about ${className}`}>
        <div className="scribble-overlays-container">
          <img
            className="click-me-text"
            src="https://res.cloudinary.com/diwkfbsgv/image/upload/v1795861235/sccribble-text-003_qsxfbw.png"
          />
          <img
            className="click-me-scribble"
            src={
              isMobile
                ? "https://res.cloudinary.com/diwkfbsgv/image/upload/v1795865744/sccribble-002_kqgsxl.png"
                : "https://res.cloudinary.com/diwkfbsgv/image/upload/v1795858290/arrow-002_ctsqx1.png"
            }
          />
          <img
            className="get-in-touch-scribble"
            src="https://res.cloudinary.com/diwkfbsgv/image/upload/v1795860700/sccribble-text-001_fdrmwx.png"
          />
        </div>

        <div className="about-contact-container">
          <Canvas onClick={handleClick}>
            <ambientLight intensity={1.0} />
            <directionalLight position={[2, 2, 4]} intensity={1.5} />
            <Suspense>
              <ContactCard scale={scale} />
            </Suspense>
          </Canvas>
        </div>

        <div ref={ref} className="about-me">
          <div
            className={`bio ${isOnScreen ? "on-screen" : "off-screen-right"}`}
          >
            <p>
              I'm Eugene Gaitano, a software developer based in Nairobi, Kenya.
              I build products end to end, from the backend logic to the
              interface people actually use.
            </p>
            <p>
              I've spent the last while building real projects rather than just
              studying theory, and it shows in how I work. I like taking a rough
              idea and getting it into something people can actually use. Most
              of my work sits at the intersection of backend systems and
              frontend design, I care about both how something works and how it
              feels to use. I've deployed my own projects to production and
              dealt with the mess that comes with that. I'm still learning
              constantly, picking up new tools and patterns as projects demand
              them.
            </p>
          </div>
          <div className="tech-stack">
            <div
              className={`tech-pill ${isOnScreen ? "on-screen" : "off-screen-down"}`}
            >
              Typescript
            </div>
            <div
              className={`tech-pill ${isOnScreen ? "on-screen" : "off-screen-down"}`}
            >
              Python
            </div>
            <div
              className={`tech-pill ${isOnScreen ? "on-screen" : "off-screen-down"}`}
            >
              PostgreSQL
            </div>
            <div
              className={`tech-pill ${isOnScreen ? "on-screen" : "off-screen-down"}`}
            >
              3D modelling
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
