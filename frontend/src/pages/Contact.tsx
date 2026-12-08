import Navbar from "../components/Navbar/Navbar";
import ScrollIndicator from "../components/ScrollIndicator/ScrollIndicator";

function Contact() {
  return (
    <div className="contact-page">
      <Navbar />

      <section>Contact page</section>

      <ScrollIndicator className="scroll-indicator">
        <svg
          className="scroll-marker"
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          fill="var(--white)"
        >
          <path d="M400-280v-400l200 200-200 200Z" />
        </svg>
      </ScrollIndicator>
    </div>
  );
}

export default Contact;
