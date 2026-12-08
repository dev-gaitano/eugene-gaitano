import { Link } from "react-router-dom";
import "./Navbar.css";
import { useIsOnScreen } from "../../hooks/useOnScreen";

interface NavbarProps {
  className?: string;
}

function Navbar({ className }: NavbarProps) {
  const { ref, isOnScreen } = useIsOnScreen<HTMLElement>();

  return (
    <nav ref={ref} className={`navbar ${className}`} aria-label="Primary">
      <Link
        to="/"
        className={`nav-link nav-home ${isOnScreen ? "on-screen" : "off-screen-left"}`}
        aria-label="Home"
      >
        HOME
      </Link>
      <Link
        to="/resume"
        className={`nav-link nav-resume ${isOnScreen ? "on-screen" : "off-screen-left"}`}
        aria-label="Resume"
      >
        RESUME
      </Link>
    </nav>
  );
}

export default Navbar;
