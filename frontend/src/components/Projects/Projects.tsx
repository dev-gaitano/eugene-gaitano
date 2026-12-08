import { Canvas } from "@react-three/fiber";
import ProjectCard from "../ui/ProjectCard";
import { Suspense, useEffect, useRef, useState } from "react";
import "./Projects.css";
import ProjectCard01 from "../ui/ProjectCard01";
import ProjectCard02 from "../ui/ProjectCard02";
import { useIsMobile } from "../../hooks/useIsMobile";
import { gsap } from "gsap";
import { useIsOnScreen } from "../../hooks/useOnScreen";

interface ProjectsProps {
  className: string;
}

const CARDS = [
  {
    id: "card-c",
    Component: ProjectCard02,
    rotationY: 2 * (Math.PI / 180),
    swipe: { x: "120vw", y: "-8vh", rotation: 16 },
    link: "www.jasmijnschrofer.com",
    linkScribble:
      "https://res.cloudinary.com/diwkfbsgv/image/upload/v1795865744/sccribble-002_kqgsxl.png",
    description:
      "A portfolio website specifically designed to showcase the creative work of acclaimed film director Jasmijn Schrofer",
    descriptionScribble:
      "https://res.cloudinary.com/diwkfbsgv/image/upload/v1795865745/sccribble-003_n8nm78.png",
  },
  {
    id: "card-b",
    Component: ProjectCard01,
    rotationY: -12 * (Math.PI / 180),
    swipe: { x: "-120vw", y: "-8vh", rotation: -16 },
    link: "www.topbox-agency.vercel.app",
    linkScribble:
      "https://res.cloudinary.com/diwkfbsgv/image/upload/v1795879134/sccribble-004_tch4sq.png",
    description:
      "An AI powered content management system to help teams create, organize, update, and publish digital content across multiple platforms",
    descriptionScribble:
      "https://res.cloudinary.com/diwkfbsgv/image/upload/v1795879135/sccribble-005_bnemnl.png",
  },
  {
    id: "card-a",
    Component: ProjectCard,
    rotationY: 10 * (Math.PI / 180),
    swipe: null,
    link: "www.wayalink.vercel.app",
    linkScribble:
      "https://res.cloudinary.com/diwkfbsgv/image/upload/v1795881054/sccribble-008_kraexa.png",
    description:
      "A dual-interface logistics tracking system designed to improve end-to-end product visibility in fragmented supply chains. Built specifically for regions with low technology adoption",
    descriptionScribble:
      "https://res.cloudinary.com/diwkfbsgv/image/upload/v1795880908/sccribble-006_oyl4xi.png",
  },
];

function Projects({ className }: ProjectsProps) {
  const rotationX = Math.PI / 2;

  const { ref, isOnScreen } = useIsOnScreen<HTMLElement>();

  // Set scale for mobile
  const isMobile = useIsMobile();
  const scale = isMobile ? 0.24 : 0.25;

  // Set active card index
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedIndex, SetRevealedIndex] = useState<number | null>(0);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tweens = useRef<(gsap.core.Tween | null)[]>([]);
  const isAnimating = useRef(false);

  useEffect(() => {
    const activeTweens = tweens.current;
    return () => {
      activeTweens.forEach((t) => t?.kill());
    };
  }, []);

  const handleCardClick = (index: number) => (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    if (isAnimating.current) return;
    if (index !== activeIndex) return;

    const isLastCard = index === CARDS.length - 1;

    if (!isLastCard) {
      const cardEl = cardRefs.current[index];
      const swipe = CARDS[index].swipe;
      if (!cardEl || !swipe) return;

      isAnimating.current = true;
      tweens.current[index]?.kill();
      tweens.current[index] = gsap.to(cardEl, {
        x: swipe.x,
        y: swipe.y,
        rotation: swipe.rotation,
        opacity: 0,
        duration: 0.65,
        ease: "power2.inOut",
        onComplete: () => {
          isAnimating.current = false;
          setActiveIndex(index + 1);
          SetRevealedIndex(index + 1);
        },
      });
    } else {
      isAnimating.current = true;
      SetRevealedIndex(null);

      const swipedIndices = Array.from(
        { length: index },
        (_, i) => i,
      ).reverse();
      const totalDuration = (swipedIndices.length - 1) * 0.18 + 0.65;

      swipedIndices.forEach((swipedIdx, i) => {
        const delay = i * 0.18;
        const tween = tweens.current[swipedIdx];
        if (delay === 0) {
          tween?.reverse();
        } else {
          gsap.delayedCall(delay, () => {
            tween?.reverse();
          });
        }
      });

      gsap.delayedCall(totalDuration, () => {
        isAnimating.current = false;
        setActiveIndex(0);
        SetRevealedIndex(0);
      });
    }
  };

  return (
    <>
      <section
        ref={ref}
        id="projects"
        className={`section projects ${className}`}
      >
        {CARDS.map((card, index) => {
          const CardComponent = card.Component;
          const isActive = index === activeIndex;
          const isShown = isOnScreen && index === revealedIndex;

          return (
            <article
              key={card.id}
              className={`project-card ${card.id} ${isActive ? "active" : "inactive"}`}
            >
              {/* Project link */}
              <a
                className={`project-link ${card.id} ${isActive ? "active" : ""} ${isShown ? "on-screen" : "off-screen-left"}`}
                href={`https://${card.link}`}
                target="_blank"
              >
                {card.link}
              </a>

              {/* Project Link scribble */}
              <img
                className={`project-link-scribble ${card.id} ${isActive ? "active" : ""} ${isShown ? "on-screen" : "off-screen-left"}`}
                src={card.linkScribble}
              />

              {/* Project card */}
              <div
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="project-card-inner"
                onClick={handleCardClick(index)}
              >
                <Canvas>
                  <ambientLight intensity={1.2} />
                  <directionalLight position={[3, 4, 5]} intensity={1.8} />
                  <Suspense>
                    <CardComponent
                      rotationX={rotationX}
                      rotationY={card.rotationY}
                      rotationZ={0}
                      scale={scale}
                    />
                  </Suspense>
                </Canvas>
              </div>

              {/* Project description */}
              <p
                className={`project-description ${card.id} ${isActive ? "active" : ""} ${isShown ? "on-screen" : "off-screen-right"}`}
              >
                {card.description}
              </p>

              {/* Project description scribble */}
              <img
                className={`project-description-scribble ${card.id} ${isActive ? "active" : ""} ${isShown ? "on-screen" : "off-screen-right"}`}
                src={card.descriptionScribble}
              />
            </article>
          );
        })}
      </section>
    </>
  );
}

export default Projects;
