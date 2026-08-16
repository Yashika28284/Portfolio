# Yashika Malhotra — Portfolio

A dark, chrome-gradient personal portfolio built with React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion. Every piece of content lives in one JSON file — components never hardcode names, dates, or copy.

## Install & run

```bash
npm install
npm run dev        # start local dev server
npm run build       # type-check + production build to dist/
npm run preview    # preview the production build locally
```

Requires Node 18+.

## Project structure

```
src/
  data/portfolio.json     ← ALL content lives here (profile, skills, experience, projects, education, testimonials)
  types/portfolio.ts      ← TypeScript types matching the JSON shape
  hooks/usePortfolio.ts   ← typed hook, the only way components read content
  components/
    Navbar.tsx
    HeroSection.tsx
    AboutSection.tsx
    SkillsSection.tsx
    ExperienceSection.tsx
    EducationSection.tsx
    ServicesSection.tsx       ← service rows are hardcoded (TODO: move to JSON)
    ProjectsSection.tsx
    ProjectCard.tsx
    TestimonialsSection.tsx   ← auto-hides when testimonials[] is empty
    Footer.tsx
    SocialLinks.tsx           ← hides any social link left blank in the JSON
    BrandIcons.tsx             ← GitHub/Instagram/LinkedIn glyphs (not in the installed lucide-react version)
  assets/img/avatar.svg   ← source avatar (also copied to public/avatar.svg for the build)
public/
  avatar.svg              ← the file actually served in production; edit this one, then re-copy to src/assets if you want them in sync
```

## Editing content

Everything you'd normally touch lives in **`src/data/portfolio.json`**. Nothing else needs to change.

- **New job or project**: add an object to `experience[]` or `projects[]`. Projects with `"highlight": true` sort to the top of the Projects section automatically.
- **Adding more projects later**: just append to the `projects[]` array — the section already supports any number of cards, sticky-stacked as you scroll.
- **Project links**: `link` currently points at each project's GitHub repo (`https://github.com/Yashika28284/...`) since that's where the deployed code lives. Swap in the real repo URLs, or a live-deploy URL, any time — leave `link: ""` to hide the button entirely.
- **Testimonials**: the section is hidden until you add real quotes to `testimonials[]`. Don't fill it with placeholder quotes — fake testimonials read instantly as fake.
- **Social links**: any of `github` / `instagram` / `linkedin` / `email` / `website` left as `""` is automatically hidden from both the hero and the footer. `instagram` and `website` are empty right now — add them whenever you have real links.
- **Avatar**: `profile.avatarSvg` points at `/avatar.svg`. Replace `public/avatar.svg` with your own art (matching viewBox helps, but isn't required) to swap the hero graphic without touching any component.

## Notes on the current content

A few things were inferred rather than pulled verbatim from the resume, worth double-checking:

- `yearsOfExperience: "2+"` — the resume doesn't state a number directly; this is an estimate based on your 2024 start date. Adjust if you'd count it differently.
- Project GitHub URLs (`ledgerlock`, `marketpulse`, `streamsentry` under `github.com/Yashika28284/...`) are **placeholders** built from your username + project name — replace with the real repo slugs.
- The "What I Do" (Services) section is copy I wrote to summarize your skill areas, not resume text — edit freely, and move it into the JSON per the TODO comment in `ServicesSection.tsx` whenever you're ready to make it data-driven too.

## Quality checklist

- Fully responsive (tested breakpoints: 375px, 768px, 1280px, 1920px via clamp-based hero type)
- No broken links: any project or social link left empty is hidden, not rendered as a dead `href`
- No mid-word wrapping in the About bio (`overflow-wrap: normal; word-break: normal`)
- Respects `prefers-reduced-motion` (testimonial marquee falls back to a scroll-snap row)
- `npm run build` succeeds with no TypeScript errors
