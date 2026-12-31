import { useRef, useState, type RefObject } from "react";
import { FaEnvelope, FaEnvelopeOpen } from "react-icons/fa";
import { email, type TypeSocialLink } from "../../data/socials";
import SocialBadge from "../ui/SocialBadge";

export default function SocialsTop({ socials }: { socials: TypeSocialLink[] }) {
  return (
    <div className="w-full md: mt-4">
      <p className="text-center mb-4 md:mb-2">Let's connect.</p>
      <div className="flex flex-col w-full gap-4 items-center">
        {socials.map((social: TypeSocialLink) => SocialBadge({ social }))}
        <HighlightBadge text={"Email"} href={`mailto:${email}`} />
      </div>
    </div>
  );
}

interface HighlightBadgeProps {
  text: string;
  href: string;
}

function HighlightBadge({ text, href }: HighlightBadgeProps) {
  const textRef: RefObject<HTMLHeadingElement | null> = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      href={href}
      target="_blank"
      className="social-badge md:px-4 hover:border-green-300 bg-[var(--primary)] hover:bg-[var(--tertiary)] justify-between hover:rounded-xl"
    >
      {isHovered ? (
        <FaEnvelopeOpen
          className="badge-icon mb-2"
          aria-label="Open Envelope Icon"
        />
      ) : (
        <FaEnvelope className="badge-icon" aria-label="Envelope Icon" />
      )}
      <h3 ref={textRef} className="social-name tracking-widest">
        {text}
      </h3>
    </a>
  );
}
