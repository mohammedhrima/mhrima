# Mohammed Hrima portfolio

Personal site for Mohammed Hrima, software engineer and author of the Ura programming language.

Live site: [mohammedhrima.github.io/mhrima](https://mohammedhrima.github.io/mhrima/)

## Stack

Vite, React, and Tailwind CSS. Content lives in `data/`. The public URL is set in `src/config/site.js`. Vite `base` defaults to `/mhrima/` and can be overridden with `VITE_BASE`.

## Local development

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

## Production build

```bash
npm run build
npm run preview
```

## Resume

The downloadable CV is `public/resume.pdf`. After editing `scripts/resume.html`, regenerate it with headless Chrome:

```bash
google-chrome --headless --disable-gpu --no-pdf-header-footer --print-to-pdf=public/resume.pdf scripts/resume.html
```

## Contact

- Email: mohammed.hrima1998@gmail.com
- GitHub: [github.com/mohammedhrima](https://github.com/mohammedhrima)
- Uranest: [github.com/uranest](https://github.com/uranest)
- LinkedIn: [linkedin.com/in/mohammedhrima](https://www.linkedin.com/in/mohammedhrima/)
- X: [x.com/MohammedHrima](https://x.com/MohammedHrima)
