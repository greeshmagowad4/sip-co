# Sip & Co: Flavour Switcher

An animated product landing page where the whole page changes with each flavour. Drinks slide across automatically, and the background colour, headline word, drink artwork and text all change together.

**Live demo:** https://greeshmagowda47.github.io/sip-co/

![Preview of the Sip & Co flavour switcher page](screenshot.png)

## Features

- Six flavours: Matcha Ritual, Strawberry Crush, Berry Dream, Caramel Cloud, Mango Sunrise and Coconut Breeze
- Flavours slide across automatically, with a progress bar and a Pause button
- Switch flavour yourself by swiping, using the arrow keys, or clicking the colour dots
- "Make it yours" panel: size, milk, ice and extras, with a live total and an Add to cart counter
- Menu section that jumps back to the chosen drink
- Responsive layout for phone, tablet and laptop
- Drink drawn as an SVG, so the page uses no images

## Built with

- HTML5
- CSS3 (custom properties for colour themes, grid layout, keyframe animations)
- JavaScript (DOM updates, timers, pointer events for swiping)
- Inline SVG

## How it works

Each flavour is one object in a list in `script.js`, holding its name, text, price and colours. When the flavour changes, the script writes that flavour's colours into CSS variables, so the background, drink and buttons all change from one place. A timer moves to the next flavour every 1.5 seconds.

## Run it on your computer

Download the files and open `index.html` in your browser. No installation is needed.

## Customise it

Open `script.js` and edit the lines at the top:

- `BRAND`: shop name and currency
- `FLAVOURS`: drink names, text, prices and colours (copy one block to add a flavour)
- `AUTO_MS`: slide speed in milliseconds (1500 is 1.5 seconds)
- `MUSIC_SRC`: add your own audio file name, and a Play music button appears

## Files

- `index.html`: page structure
- `style.css`: styles and animations
- `script.js`: flavour data and behaviour

## Author

Made by [@greeshmagowad4](https://github.com/greeshmagowda47)
