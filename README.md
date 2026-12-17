# SLMA Portfolio Website

A responsive, single-page personal portfolio built with HTML5, CSS3 and vanilla JavaScript. The visual direction is Midnight Navy + Electric Blue with a dark/light theme.

## Run locally
1. Extract the ZIP.
2. Open the `SLMA-Portfolio` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension if installed.
4. Test the desktop and mobile layouts.

No Node.js, backend, database or build process is required.

## Included features
- Responsive navigation and mobile menu
- Dark/light theme toggle (saved in browser local storage)
- Typing animation and scroll reveal
- Project category filters and project detail dialogs
- Contact form validation that prepares an email using the visitor's email application
- Back-to-top control
- Basic SEO metadata and accessibility support

## Before submitting
- Replace the `SLMA` profile-photo placeholder in `index.html` with your own profile image. Keep the image in `assets/images/profile/` and update the markup.
- Replace illustrative project artwork with genuine project screenshots. The current project visuals are CSS illustrations, not evidence of completed project work.
- Verify each project description, contribution, technology and status. Do not claim unfinished work as complete.
- Create your CV PDF and place it in `documents/`. Update the CV section in `index.html` to link to the actual PDF when ready.
- Confirm that your GitHub and LinkedIn links are correct and public.
- The contact form does not send messages to a server or store submissions. It validates fields and opens a `mailto:` link.
- Add repository links and a live website URL after publishing.

## Deployment to GitHub Pages
1. Create a public GitHub repository named `slma-portfolio`.
2. Upload the contents of this project folder (the files inside `SLMA-Portfolio`, not an extra nested folder).
3. In the repository, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and test the provided URL.

## Project structure
```text
SLMA-Portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/profile/
│   ├── images/projects/
│   └── icons/
├── documents/
├── README.md
├── LICENSE
└── CUSTOMISATION-CHECKLIST.md
```

## Technology
HTML5 · CSS3 · JavaScript · Git · GitHub · GitHub Pages

## Licence
See `LICENSE`. Replace or remove it if your university or repository requires another licence.
