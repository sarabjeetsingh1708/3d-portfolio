# Sarabjeet Singh – 3D Portfolio

![Sarabjeet Singh – Backend, AI & Full-Stack Developer](public/og-image.png)

My personal portfolio: an interactive 3D island built with React and Three.js, plus my experience, skills and projects.

**Live site:** https://sarabjeet1708portfolio.netlify.app

## About me

I'm a B.Tech Computer Science and Design student at IIIT Delhi (2023–2027). I build backend systems, AI applications and full-stack products. I'm currently an undergraduate researcher at the MicroBiome Informatics Lab, working on MiFRiX, a distributed microbiome risk assessment platform.

## Pages

| Page | What's on it |
| --- | --- |
| **Home** | Animated 3D island scene with optional background music |
| **About** | Skills and work experience timeline |
| **Projects** | Selected projects with tech stack and links |
| **Contact** | Contact form (EmailJS) with an animated 3D fox |

## Tech stack

- **React 18** and **Vite 6**
- **Three.js** with **React Three Fiber** and **Drei** for the 3D scenes
- **Tailwind CSS** for styling
- **React Router** with lazy-loaded pages
- **EmailJS** for the contact form
- Deployed on **Netlify**

## Run locally

```bash
npm install
npm run dev
```

The contact form needs EmailJS keys in a `.env` file:

```
VITE_APP_EMAILJS_SERVICE_ID=...
VITE_APP_EMAILJS_TEMPLATE_ID=...
VITE_APP_EMAILJS_PUBLIC_KEY=...
```

Build for production with `npm run build`; the output goes to `dist/`.

## Performance notes

- The island model is compressed (WebP textures, quantized normals and indices): 12 MB down to 6 MB.
- The loading screen tracks real download progress and closes once the island is on screen.
- Pages are code-split, so About and Projects don't download the 3D libraries.
- Background music loads only when you press play.

## Contact

- GitHub: [sarabjeetsingh1708](https://github.com/sarabjeetsingh1708)
- LinkedIn: [Sarabjeet Singh](https://www.linkedin.com/in/sarabjeet-singh-a352802b0/)
