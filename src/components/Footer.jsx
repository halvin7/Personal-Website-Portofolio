import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const socials = [
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/halvin-wijaya-sutanto/",
    },
    {
      icon: FaGithub,
      label: "GitHub",
      href: "https://github.com/halvin7",
    },
    // {
    //   icon: IoMdMail,
    //   label: "Email",
    //   href: "mailto:halvinwijayas7@gmail.com",
    // },
  ];

  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <p className="text-muted text-xs font-body">
            © 2026 Halvin Wijaya Sutanto
          </p>
        </div>
        {/* 
        <p className="text-muted text-xs font-body">Software Engineer</p> */}

        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-xl bg-card border border-border hover:border-accent/40 hover:text-accent text-muted flex items-center justify-center transition-all"
            >
              <Icon size={16} />
            </a>
          ))}

          <button
            onClick={scrollTop}
            className="w-8 h-8 rounded-lg bg-accent hover:bg-accent-hover text-white flex items-center justify-center transition-colors ml-2"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
