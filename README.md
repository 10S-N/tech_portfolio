# Portfolio

A single-page portfolio. Plain HTML, CSS and JavaScript. No framework, no build step.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure. You rarely need to touch this. |
| `styles.css` | All colors, fonts and layout. |
| `app.js` | Fills the page with your content and runs the small effects. |
| `content.js` | **Your text, links and projects. Edit this file.** (`intro` is the text inside the zoomed laptop screen.) |
| `assets/photo.png` | Your 3D avatar as a clean cutout with no background. |
| `assets/resume.pdf` | Your resume PDF. Update this file when the resume changes. |

## Test locally

Pick one way:

1. Double-click `index.html` to open it in a browser, or
2. Run a small local server from this folder (use this if the browser blocks local files):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in Chrome. Press `Ctrl+C` in the
terminal to stop the server.

## How the opening works

On a desktop screen, the hero shows a large avatar with the laptop inside a
thin half oval line: the halo. The avatar floats, turns in 3D toward the
pointer and blinks its eyes. A small dot moves along the line. Three links
sit on the halo: About me on the left, Technical skills at the top and Contact
on the right. Each link enlarges on hover and opens its own page inside the
laptop. A small "Zoom in" button sits on the laptop and scrolls straight to
the zoomed screen.

As you scroll, the halo fades out and only the laptop screen grows to fill
the window. The avatar stays still behind it. The screen has four separate
pages: Home, About me, Technical skills and Contact. Use the tabs at the top
of the screen to switch pages. Scroll again to reach the My work section.

On screens under 900 px wide, or when the visitor has reduced motion on, the
zoom is off. The halo stays, and the dot stops when motion is reduced. The
laptop pages open as a full-screen overlay instead.

The text on the laptop pages lives in `content.js`: `intro`, `about` and
`skills`. `about` can contain small HTML spans so key words get their own
fonts. The laptop screen itself has no words on it. It is a dark screen with
a soft glow, and scrolling opens it into the Home page.

## Case study popup

Each project card has a "View case study" button at the bottom. It opens a
popup with the problem, your role, key decisions, the outcome, and an
architecture diagram built from the project's `arch` list in `content.js`.
Each `arch` item has a `title`, a short `detail`, and optional `tags`.
At the bottom of the popup, Previous and Next move through the other case
studies. The Left and Right arrow keys do the same. Close the popup with
the X button, the Esc key, or a click outside it.

The top nav underlines the current page (Work, About, or Contact). The X
button at the top right of the laptop closes it.

## Checklist before you apply

1. `content.js`: check `name`, `role`, `hook`, `status`, `email`, `github`, `linkedin`.
2. Replace `assets/resume.pdf` when you update your resume.
3. Keep each case study in 4 short parts: problem, role, decisions, outcome.
4. Update `about` and `skills` when they change.
5. Scroll through once on your phone.

Projects live in the `projects` array. Copy one block to add a project.
Leave `demo` or `code` empty and that button does not show. Add an `arch`
list to show the architecture diagram in the popup.

## Deploy (free)

GitHub Pages: push this folder to a repo named `yourhandle.github.io`,
then open `https://yourhandle.github.io`.

Or drag the folder into Netlify Drop.

## Next version ideas

- Short screen-recording clips for each project.
- More interactive scenes on the laptop screen.
- Share image (`og:image`) once the site has a public URL.
- Project pages instead of one long page.
