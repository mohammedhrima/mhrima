import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { site } from "@/src/config/site";

const CHANNELS = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: FaEnvelope,
  },
  {
    label: "GitHub",
    value: "github.com/mohammedhrima",
    href: site.github,
    icon: FaGithub,
  },
  {
    label: "Uranest",
    value: "github.com/uranest",
    href: site.uranest,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mohammedhrima",
    href: site.linkedin,
    icon: FaLinkedin,
  },
  {
    label: "X",
    value: "@MohammedHrima",
    href: site.x,
    icon: FaXTwitter,
  },
];

export default function ContactPage() {
  return (
    <div className="page">
      <p className="kicker">Contact</p>
      <h1 className="display page-title">Get in touch</h1>
      <p className="lede">
        Email is the simplest way to reach me. The other links go to the profiles I keep current.
      </p>

      <section className="pane contact-primary">
        <h2>Email</h2>
        <a className="contact-email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <p className="muted">{site.location}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={`mailto:${site.email}`}>Send email</a>
          <a className="btn" href={site.resumePath} download="Mohammed-Hrima-Resume.pdf">Download CV</a>
        </div>
      </section>

      <section className="card-grid contact-grid">
        {CHANNELS.map((channel) => {
          const Icon = channel.icon;
          const external = channel.href.startsWith("http");
          return (
            <a
              key={channel.label}
              className="pane contact-card"
              href={channel.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon aria-hidden="true" />
              <span>
                <strong>{channel.label}</strong>
                <span className="muted">{channel.value}</span>
              </span>
            </a>
          );
        })}
      </section>
    </div>
  );
}
