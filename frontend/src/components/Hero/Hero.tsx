import { Canvas } from "@react-three/fiber";
import BubbleText from "../ui/BubbleText";
import { Suspense } from "react";
import "./Hero.css";
import { useIsMobile } from "../../hooks/useIsMobile";
import { useIsOnScreen } from "../../hooks/useOnScreen";

const DESKTOP_BUBBLE_MODEL = "/portfolio_bubble_text_desktop.glb";
const MOBILE_BUBBLE_MODEL = "/portfolio_bubble_text_mobile.glb";

interface HeroProps {
  className: string;
  setIsLoaded: React.Dispatch<React.SetStateAction<boolean>>;
}

function Hero({ className, setIsLoaded }: HeroProps) {
  const { ref, isOnScreen } = useIsOnScreen<HTMLDivElement>();
  const isMobile = useIsMobile();
  const scale = isMobile ? 1.0 : 0.65;

  return (
    <>
      <section id="hero" className={`section hero ${className}`}>
        <div ref={ref} className="hero-content">
          <h1
            className={`hero-header ${isOnScreen ? "on-screen" : "off-screen-up"}`}
          >
            GAITANO'S
          </h1>
          <div className="bubble-container">
            <Canvas>
              <Suspense fallback={null}>
                <ambientLight intensity={0.8} />
                <directionalLight position={[0, 0, 5]} intensity={1.0} />
                <BubbleText
                  key={isMobile ? "mobile" : "desktop"}
                  modelPath={
                    isMobile ? MOBILE_BUBBLE_MODEL : DESKTOP_BUBBLE_MODEL
                  }
                  setIsLoaded={setIsLoaded}
                  rotationX={0}
                  rotationY={0}
                  rotationZ={0}
                  scale={scale}
                />
              </Suspense>
            </Canvas>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
