# Seo

An editable recreation of your published Figma Make prototype, renamed from Unwoven to **Seo**. Built with React, Vite, Three.js, and Tailwind CSS.

## Run in Visual Studio Code

Open this folder or `Seo.code-workspace` in VS Code. In its terminal:

```sh
npm install
npm run dev
```

Open **http://127.0.0.1:5173**. Changes to source files update the running app automatically. Node.js 20.19+ or 22.12+ is required; Node.js 24 works.

The dependencies are already installed in this workspace. You can also use **Terminal → Run Task → Start Seo**. The included VS Code launch configuration opens Chrome with debugging attached after the development server starts.

## Where to edit

| File                                 | Purpose                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------ |
| `src/App.jsx`                        | Navigation, museum state, artwork selection, panels, and archive actions |
| `src/components/DiaryEntry.jsx`      | Feelings, daily context, activities, pottery, cooking, and exhibit views |
| `src/components/CollageStudio.jsx`   | Scrapbook canvas, photos, notes, tearing, layers, and threads            |
| `src/components/SculptureStudio.jsx` | Sculpture editor and shape controls                                      |
| `src/components/MusicStudio.jsx`     | Music disc creation and burning animation                                |
| `src/components/Deleter.jsx`         | Work picker, removal from display, and recoverable archive flow          |
| `src/components/SceneTransition.jsx` | Reduced-motion-aware pale transitions between screens                    |
| `src/components/shared.jsx`          | Buttons, animated headings, icons, sound player, and photo viewer        |
| `src/museum/MuseumScene.jsx`         | Three.js room, lighting, navigation, and artwork interactions            |
| `src/museum/geometry.js`             | Sculpture geometry, materials, and museum objects                        |
| `src/museum/furnishings.js`          | Rugs, four benches, side tables, seven plants, lamps, and dust           |
| `src/museum/navigation.js`           | Floor collisions and clear viewpoints around neighbouring objects        |
| `src/lib/artwork.js`                 | Canvas artwork renderers and colour helpers                              |
| `src/lib/audio.js`                   | Ambient audio and interaction sounds                                     |
| `src/lib/archive.js`                 | Local archive persistence and JSON export                                |
| `src/data/collection.js`             | Example artworks, writing prompts, and interaction hints                 |
| `src/styles/app.css`                 | Design tokens, interface styles, motion, and Tailwind utilities          |
| `src/styles/fonts.css`               | Locally served original fonts                                            |

Tailwind scans the JSX files, so new utility classes work as you edit. Artwork is generated with canvas and Three.js; the museum does not depend on remote image URLs.

## Using the museum

- Walk with WASD or arrow keys, drag to look, and click the floor to move. On touch screens, drag and tap.
- Use **View works** to select a piece without walking.
- **Begin a diary entry** opens the feelings → context → activity → personalisation flow.
- After placing a creation, return to the museum and select **Keep in my archive** to save it.
- **My space** changes the room's atmosphere. **Sound** controls volume and ambient mood.
- **Export diary** downloads saved artworks as JSON, including scrapbook pictures.
- **Take to The Deleter** takes a work off display and keeps it in the archive. Use **Put back on display** to restore it. The Deleter also opens from its back-wall door or **View works**.

## Local archive

The original published account service has been replaced with IndexedDB storage in your browser. No account or password is required. Saved works survive reloads on the same browser and origin; clearing browser site data removes them. Use the development URL above consistently and export a backup when needed. Unsaved pieces placed during a visit remain temporary until you choose **Keep in my archive**.

This project does not connect to the original site's accounts or migrate its saved data. Export currently provides a portable JSON backup; an import interface and cloud synchronisation are not implemented.

## Check and build

```sh
npm run build       # Production files in dist/
npm run preview     # Preview the production build
npm test            # Desktop and mobile browser tests
npm run test:unit   # Camera and walking collision tests
npm run format      # Format source files
```

Tests use an isolated headless installation of Google Chrome on macOS. On other operating systems, run `npx playwright install chromium` first.

## Source and fonts

Reconstructed from [your published prototype](https://march-flute-71101367.figma.site/), using its publicly delivered interface code, styles, and procedural artwork. This is a standalone React project, rather than the original Figma Make source export. The compiled Three.js code has been replaced with the matching npm package, and interface code has been converted back to JSX and organised into modules.

Google Sans, Google Sans Code, and Caveat are included locally with their licenses in `public/fonts/`.

## Preserved design history

The chat you supplied is saved in `docs/figma-history.txt`. Its version 12 notes describe changes beyond the published snapshot: The Deleter, a furnished room, stronger text backgrounds, camera clearance, and smoother transitions. Those behaviours have been reconstructed here.

The notes contain descriptions, without the later source code or the six additional works' titles. The six added collection entries in `src/data/collection.js` are editable stand-ins; their exact original artwork and wording could not be recovered. The pottery, kitchen, and finishing screens retain the original opaque beige design, as described in the notes.

The second attachment is in `docs/check-in-source-and-interactions.txt`. Its check-in code matches `DiaryEntry.jsx`: seventeen feeling words, independent multi-selection, a note per tap, and emotion/context-based suggestions that can always be overridden. The letter assembly, hover effects, spatial navigation, and quiet audio controls are preserved; decorative motion stops for reduced-motion preferences.
