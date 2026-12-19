# josephsurla

Personal portfolio site for Joseph Surla, built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com).

## Tech stack

- **[Astro 7](https://docs.astro.build)**: static site framework
- **[Tailwind CSS 4](https://tailwindcss.com/docs)**: styling, loaded through the `@tailwindcss/vite` plugin
- **[Commit Mono](https://commitmono.com)**: variable font, self-hosted from `public/fonts/`
- **[Prettier](https://prettier.io)** with `prettier-plugin-astro`: code formatting

## Getting started

### Prerequisites

- Node.js `>=22.23.4` (see `engines` in `package.json`)
- [pnpm](https://pnpm.io)

### Install and run

```sh
pnpm install
pnpm dev
```

The dev server runs at <http://localhost:4321>.

To run it in the background instead:

```sh
pnpm astro dev --background
pnpm astro dev status   # check whether it is running
pnpm astro dev logs     # view server output
pnpm astro dev stop     # stop it
```

## Commands

Run these from the project root:

| Command                        | Action                                        |
| :----------------------------- | :-------------------------------------------- |
| `pnpm install`                 | Install dependencies                          |
| `pnpm dev`                     | Start the dev server at `localhost:4321`      |
| `pnpm build`                   | Build the production site to `./dist/`        |
| `pnpm preview`                 | Preview the production build locally          |
| `pnpm astro ...`               | Run Astro CLI commands (`astro add`, `check`) |
| `pnpm exec prettier --write .` | Format the codebase                           |
| `pnpm exec prettier --check .` | Check formatting without writing changes      |

## Project structure

```text
/
├── public/                 # Static assets served as-is
│   ├── favicon.ico
│   ├── favicon.svg
│   └── fonts/
│       └── CommitMono-Variable.woff2
├── src/
│   ├── layout/
│   │   └── Layout.astro    # Shared page layout
│   ├── pages/
│   │   └── index.astro     # Home page (/)
│   └── styles/
│       └── global.css      # Tailwind import and @font-face rules
├── astro.config.mjs        # Astro config (registers the Tailwind Vite plugin)
├── .prettierrc.json        # Prettier config
└── package.json
```

Astro turns each `.astro` or `.md` file in `src/pages/` into a route named after the file. See the [routing guide](https://docs.astro.build/en/guides/routing/) for details.

## Styling

`src/styles/global.css` imports Tailwind and defines the `Commit Mono` font face (weights 200–700). Import this stylesheet from the layout so every page gets Tailwind utilities and the font.

## Code style

Formatting is set in `.prettierrc.json` and `.editorconfig`:

- 2-space indentation, LF line endings
- Single quotes and semicolons
- `.astro` files are formatted with `prettier-plugin-astro`

`.vscode/extensions.json` recommends the official Astro VS Code extension.

## Resources

- [Astro documentation](https://docs.astro.build)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
