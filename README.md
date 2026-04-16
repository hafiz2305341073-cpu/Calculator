# Pulse Calculator

A lightweight, responsive calculator built with plain HTML, CSS, and JavaScript.

## Features

- Modern UI with gradient background and glass-style card
- Basic arithmetic operations:
  - Addition (`+`)
  - Subtraction (`-`)
  - Multiplication (`*`)
  - Division (`/`)
  - Modulo (`%`)
- Utility actions:
  - `AC` (clear all)
  - `DEL` (delete last character)
  - `±` (toggle sign)
  - Decimal input (`.`)
- Keyboard support:
  - Digits: `0-9`
  - Operators: `+`, `-`, `*`, `/`, `%`
  - Equals: `Enter` or `=`
  - Backspace: `Backspace`
  - Clear: `Escape`
- Handles invalid math operations like divide-by-zero by showing `Error`

## Project Structure

- `index.html` - App markup and button layout
- `styles.css` - Visual design and responsive styling
- `script.js` - Calculator logic and keyboard interactions

## Run Locally

No build tools or dependencies are required.

1. Open `index.html` in your browser.

Optional (VS Code Live Server):

1. Install a Live Server extension.
2. Right-click `index.html` and choose **Open with Live Server**.

## Notes

- This is a static frontend app.
- All computations run in the browser.
