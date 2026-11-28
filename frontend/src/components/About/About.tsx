import { Canvas } from "@react-three/fiber";
import ContactCard from "../ui/ContactCard";
import { Suspense } from "react";
import "./About.css";
import { useIsMobile } from "../../hooks/useIsMobile";

interface AboutProps {
  className: string;
}

function About({ className }: AboutProps) {
  const isMobile = useIsMobile();
  const scale = isMobile ? 0.28 : 0.18;

  return (
    <>
      <section id="about" className={`section about ${className}`}>
        <div className="scribble-overlays-container">
          {/*<p className="click-me-text">Click me</p>*/}
          <img
            className="click-me-text"
            src="https://res.cloudinary.com/diwkfbsgv/image/upload/v1795861235/sccribble-text-003_qsxfbw.png"
          />
          <img
            className="click-me-scribble"
            src="https://res.cloudinary.com/diwkfbsgv/image/upload/v1795858290/arrow-002_ctsqx1.png"
          />
          {/*<p className="get-in-touch-text">GET IN TOUCH</p>*/}
          <img
            className="get-in-touch-scribble"
            src="https://res.cloudinary.com/diwkfbsgv/image/upload/v1795860700/sccribble-text-001_fdrmwx.png"
          />
        </div>

        <div className="contact-container">
          <Canvas>
            <ambientLight intensity={1.0} />
            <directionalLight position={[2, 2, 4]} intensity={1.5} />
            <Suspense>
              <ContactCard scale={scale} />
            </Suspense>
          </Canvas>
        </div>

        <div className="about-me">
          <div className="bio">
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
            <div className="tech-pill">Typescript</div>
            <div className="tech-pill">Python</div>
            <div className="tech-pill">PostgreSQL</div>
            <div className="tech-pill">3D modelling</div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
