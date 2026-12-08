import { Link } from "react-router-dom";
import "./Navbar.css";
import { useIsOnScreen } from "../../hooks/useOnScreen";

interface NavbarProps {
  className?: string;
}

function Navbar({ className }: NavbarProps) {
  const currentPath = window.location.pathname;

  const { ref, isOnScreen } = useIsOnScreen<HTMLElement>();

  return (
    <nav ref={ref} className={`navbar ${className}`} aria-label="Primary">
      <Link
        to="/"
        className={`nav-link nav-home ${currentPath == "/" ? "current-page" : ""} ${isOnScreen ? "on-screen" : "off-screen-left"}`}
        aria-label="Home"
      >
        HOME
      </Link>
      <Link
        to="/resume"
        className={`nav-link nav-resume ${currentPath == "/resume" ? "current-page" : ""} ${isOnScreen ? "on-screen" : "off-screen-left"}`}
        aria-label="Resume"
      >
        RESUME
      </Link>
    </nav>
  );
}

export default Navbar;
