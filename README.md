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
| `assets/photo-head.png` | The head and upper hair (cut from `photo.png`), with a soft fade at the collar. It turns with the pointer around the collar line. |
| `assets/photo-face.png` | The face layer (cut from `photo.png`). It moves a little more than the hair, for depth. |
| `assets/photo-eyes.png` | The two irises. They move inside the eye shape to look at the cursor. |
| `assets/eye-mask.png` | The eye shape that clips the irises, so they never draw over the lids. |
| `assets/photo-body.png` | The still body layer (the full lower half of `photo.png`). It holds the shoulders, laptop, and the lower hair strands, so the hair stays joined to the body when the head turns. |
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

On a desktop screen, the hero shows the name and a one-line intro on the
left, and a large avatar with the laptop inside a thin half oval line (the
halo) on the right. The body stays still while the head and long hair lean
and turn in 3D to follow the pointer. The face moves a little more than the
hair for depth, a soft light and shade shifts on the face, and the eyes
look toward the pointer and blink. A small dot moves along the line. Three links
sit on the halo: About me on the left, Technical skills at the top and Contact
on the right. Each link enlarges on hover and opens its own page inside the
laptop. A small "Zoom in" button sits on the laptop and scrolls straight to
the zoomed screen.

As you scroll, the avatar and halo fade out first. The laptop screen dims to
the dark page colour, then opens as a soft rounded card into the full window
while the Home page content zooms in with it. The screen has four separate
pages: Home, About me, Technical skills and Contact. Use the tabs at the top
of the screen to switch pages. Scroll down to reach the My work section.
Scroll up, press Esc, or click the × button at the top right to go back to
the main page.

On screens under 900 px wide, or when the visitor has reduced motion on, the
zoom is off. The halo stays, and the dot stops when motion is reduced. The
laptop pages open as a full-screen overlay instead.

The text on the laptop pages lives in `content.js`: `intro`, `about` and
`skills`. `about` can contain small HTML spans so key words get their own
fonts. The laptop screen itself has no words on it. It shows a warm sunset ombre
with a soft glow, and scrolling opens it into the Home page.

## Case study popup

Each project card has a "View case study" button at the bottom. It opens a
popup with the problem, your role, key decisions, the outcome, and an
architecture diagram built from the project's `arch` list in `content.js`.
Each `arch` item has a `title`, a short `detail`, and optional `tags`.
At the bottom of the popup, Previous and Next move through the other case
studies. The Left and Right arrow keys do the same. Close the popup with
the X button, the Esc key, or a click outside it.

Scroll up, press Esc, or click the × button at the top right of the laptop
to go back to the main page.

## Checklist before you apply

1. `content.js`: check `name`, `tagline`, `role`, `hook`, `status`, `email`, `github`, `linkedin`.
2. Replace `assets/resume.pdf` when you update your resume.
3. Keep each case study in 4 short parts: problem, role, decisions, outcome.
4. Update `about` and `skills` when they change.
5. Scroll through once on your phone.

Projects live in the `projects` array. Copy one block to add a project.
Leave `demo` or `code` empty and that button does not show. Add an `arch`
list to show the architecture diagram in the popup. An optional `highlights`
list adds the colored fact bubbles on the card and in the popup. `status`
and `period` add the small chips at the top. Every project sits in its own
full-width row; the first project gets the larger featured card.

## Deploy (free)

GitHub Pages: push this folder to a repo named `yourhandle.github.io`,
then open `https://yourhandle.github.io`.

Or drag the folder into Netlify Drop.

## Next version ideas

- Short screen-recording clips for each project.
- More interactive scenes on the laptop screen.
- Share image (`og:image`) once the site has a public URL.
- Project pages instead of one long page.
