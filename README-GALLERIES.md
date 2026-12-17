# SLMA Portfolio — Multiple Project Screenshot Galleries

This update adds an independent screenshot gallery to each project card.

## Add screenshots
Copy your real screenshots into the matching folder:

- `assets/images/projects/sm-motors/`
- `assets/images/projects/smart-bookshelf/`
- `assets/images/projects/portfolio/`

Then open `js/script.js` and add each image path to the matching array in `projectGalleries`.

Example:

```js
motors: [
  "assets/images/projects/sm-motors/dashboard.png",
  "assets/images/projects/sm-motors/vehicle-management.png",
  "assets/images/projects/sm-motors/rentals.png"
]
```

The gallery creates one dot per image. The highlighted dot shows the current image. Previous/Next and dot clicks navigate within that project's gallery only. Add more paths to add more dots and screenshots.

If an image list is empty, the original illustrative artwork remains visible. Do not present illustrative artwork as a real project screenshot.

## Run
Open `index.html` in your browser. Keep the `css`, `js`, and `assets` folders beside `index.html`.
