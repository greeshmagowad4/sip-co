# Flavour Switcher

An animated product landing page where swiping changes the whole page to a new flavour: background, giant headline word, drink colours and text all change together. Built with plain HTML, CSS and JavaScript, with no frameworks and no images (the drink is drawn as an SVG).

## Features

- Flavours slide across automatically every 1.5 seconds, with no clicking needed,, with a progress bar and a Pause button
- Six flavours: Matcha Ritual, Strawberry Crush, Berry Dream, Caramel Cloud, Mango Sunrise, Coconut Breeze
- Swipe, arrow keys or clickable dots to change flavour yourself
- Page colours, headline and drink artwork update per flavour
- "Make it yours" panel: size, milk, ice and extras, with a live total
- Add to cart with a cart counter and confirmation message
- Optional music button: add your own audio file and set `MUSIC_SRC` in `script.js` (no music by default)
- Menu section that jumps back to the selected drink
- Responsive layout and reduced-motion support

## Run it

Open `index.html` in your browser. No build step is needed.

## Customise

Open `script.js` and edit `BRAND` and `FLAVOURS` at the top: shop name, drink names, taglines, prices, colours and currency. To add a flavour, copy one block in `FLAVOURS` and change its values. To use your own music, add an audio file (for example `music.mp3`) to the repo and set `MUSIC_SRC = "music.mp3"`; a Play music button then appears. Only use music you have the right to use. To change the slide speed, edit `AUTO_MS` (in milliseconds, so 3000 is 3 seconds).

## Deploy on GitHub Pages

1. Push these files to a GitHub repository.
2. Go to **Settings, then Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
4. After a minute, your site is live at `https://<your-username>.github.io/<repo-name>/`.

## Files

- `index.html`: page structure
- `style.css`: styles and animations
- `script.js`: flavour data and behaviour

