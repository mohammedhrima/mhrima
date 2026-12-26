/**
 * Public site URL and identity. GitHub Pages currently serves the app at
 * https://mohammedhrima.github.io/mhrima/. Change SITE_URL here, plus
 * index.html, robots.txt, and sitemap.xml, if the host changes later.
 */
export const SITE_URL = "https://mohammedhrima.github.io/mhrima";

export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${String(path).replace(/^\//, "")}`;
}

export const site = {
  url: SITE_URL,
  name: "Mohammed Hrima",
  title: "Software Engineer",
  headline: "Full stack engineer and compiler author",
  email: "mohammed.hrima1998@gmail.com",
  phone: "+212 783 52 58 80",
  phoneHref: "tel:+212783525880",
  location: "Morocco",
  github: "https://github.com/mohammedhrima",
  uranest: "https://github.com/uranest",
  linkedin: "https://www.linkedin.com/in/mohammedhrima/",
  x: "https://x.com/MohammedHrima",
  twitterHandle: "@MohammedHrima",
  uraRepo: "https://github.com/uranest/ura",
  uraJsRepo: "https://github.com/uranest/ura-js",
  resumePath: assetUrl("resume.pdf"),
  ogImagePath: "/og.png",
  defaultTitle: "Mohammed Hrima | Software Engineer and Compiler Author",
  defaultDescription:
    "Mohammed Hrima is a software engineer in Morocco. He builds full stack products and created Ura, a statically typed compiled language with an LLVM compiler.",
};

export const routes = [
  { path: "/", title: site.defaultTitle, description: site.defaultDescription },
  {
    path: "/projects",
    title: "Projects | Mohammed Hrima",
    description:
      "Flagship work by Mohammed Hrima: the Ura language and compiler, UraJS, mini llvm, arena allocator, Webserv, and production client applications.",
  },
  {
    path: "/experience",
    title: "Experience | Mohammed Hrima",
    description:
      "Work history for Mohammed Hrima, from freelance full stack engineering and Yakeey to GoQuant, aerospace manufacturing, and earlier software roles.",
  },
  {
    path: "/education",
    title: "Education | Mohammed Hrima",
    description:
      "Education for Mohammed Hrima, including 1337 at Mohammed VI Polytechnic University in the 42 Network, mechanical engineering, and earlier diplomas.",
  },
  {
    path: "/skills",
    title: "Skills | Mohammed Hrima",
    description:
      "Technical skills for Mohammed Hrima across compilers, C and C++, full stack web development, testing, databases, and DevOps.",
  },
  {
    path: "/resume",
    title: "Resume | Mohammed Hrima",
    description:
      "Download the resume of Mohammed Hrima, software engineer and author of the Ura programming language.",
  },
  {
    path: "/contact",
    title: "Contact | Mohammed Hrima",
    description:
      "Contact Mohammed Hrima by email, GitHub, Uranest, LinkedIn, or X.",
  },
  {
    path: "/ura",
    title: "Ura Language | Mohammed Hrima",
    description:
      "Ura is a statically typed compiled language created by Mohammed Hrima. Indentation instead of braces, native code through LLVM.",
  },
  {
    path: "/ura/learn",
    title: "Ura Book | Mohammed Hrima",
    description: "Twenty complete Ura programs. Each lesson adds one language idea.",
  },
  {
    path: "/ura/packages",
    title: "Ura Packages | Mohammed Hrima",
    description: "Official Ura libraries published in the Uranest GitHub organization.",
  },
  {
    path: "/urajs",
    title: "UraJS | Mohammed Hrima",
    description:
      "UraJS is a zero dependency TypeScript frontend framework with a custom JSX runtime, routing, and a live reloading dev server.",
  },
];

export function routeMeta(pathname) {
  const exact = routes.find((route) => route.path === pathname);
  if (exact) return exact;
  if (pathname.startsWith("/ura/learn/")) {
    return {
      path: pathname,
      title: "Ura Lesson | Mohammed Hrima",
      description: "A complete Ura program from the language book.",
    };
  }
  return routes[0];
}

export function absoluteUrl(path = "/") {
  const root = SITE_URL.replace(/\/$/, "");
  if (!path || path === "/") return `${root}/`;
  return `${root}${path.startsWith("/") ? path : `/${path}`}`;
}
