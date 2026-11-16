# Expandable Electric Login

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/expandable-electric-login/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable recreation of the uploaded 15.03-second screen recording.

## Screen content reproduced

- Heading: **Expandable Electric Login**
- A small glowing pill-shaped **LOGIN** trigger
- Clicking the trigger expands it into a tall dark login panel
- Animated cyan, blue, purple, and pink electric border
- Centered glowing **Welcome** heading
- Underline-style Username and Password fields
- Cyan outlined **SIGN IN** button that fills with neon cyan on hover
- The expanded panel can be closed with the × control or Escape

The video alternates between the collapsed login pill and expanded login form.

## HTML source visible in the video

The code pane visibly contains this structure, which is transcribed and included in `index.html`:

```html
<div class="expand-wrapper">
    <div class="btn-text">Login</div>

    <div class="form-content">
        <h2>Welcome</h2>
        <div class="input-box">
            <input type="text" placeholder="Username" required>
        </div>
        <div class="input-box">
            <input type="password" placeholder="Password" required>
        </div>
        <button class="submit-btn">Sign In</button>
    </div>
</div>
```

The original CSS and JavaScript are not fully visible in the recording. The animated electric border, expansion transition, responsive layout, close behavior, and demo form feedback are reconstructed to reproduce the screen and provide a working project.

## Run

1. Extract the ZIP.
2. Open `index.html` in Chrome, Firefox, Safari, or Edge.
3. Click **LOGIN** to expand the form.
4. Enter any username and password, then click **SIGN IN**.
5. Close using × or press Escape.

No npm, framework, external images, or internet connection is required.

## Files

- `index.html` — visible HTML structure and source snippet
- `style.css` — electric border, expansion animation, form styling
- `script.js` — expand/collapse and demo form interaction
- `README.md` — source notes and run instructions

## Authentication note

The form is a front-end demonstration only. It does not authenticate users or connect to a server.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
