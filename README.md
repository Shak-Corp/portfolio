# Shashank Daksh — Portfolio

Personal portfolio website for Shashank Daksh — Developer · Singer · Stand-Up Comedian.

## Features

- Space / NASA dark theme with immersive animations
- Launch sequence intro with rocket & UFO
- Interactive starfield with parallax
- Live skills editor — add, remove, update skills
- Live projects editor — full CRUD in the browser
- Inline text editing for bio, descriptions, stats
- All edits saved to `localStorage`
- GitHub Pages ready — zero build step

## Hosting on GitHub Pages

1. Fork or upload this repository to GitHub
2. Go to **Settings → Pages**
3. Set source to **main branch / root folder**
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`

## Editing Your Data

### Quick edits (no code needed)
1. Open your live site
2. Click the **✎ Edit** button in the top-right corner
3. Click any text on the page to edit it inline
4. Use the Skills and Projects panels that appear to add/remove/modify entries
5. All changes save automatically to your browser's localStorage

### Permanent edits
Edit `js/data.js` directly — the `PortfolioData` object contains all skills and projects.

## Structure

```
index.html          — Main page
css/
  style.css         — Core styles & space theme
  animations.css    — All keyframe animations
js/
  data.js           — All content data
  launch.js         — Intro launch sequence
  stars.js          — Starfield canvas
  render.js         — Dynamic content renderer
  animations.js     — Scroll reveal, cursor, effects
  editor.js         — Edit mode system
  main.js           — Init & misc effects
```

## Credits

Built by **Shashank Daksh**  
GitHub: [@willgags](https://github.com/willgags)  
Instagram: [@willgags](https://instagram.com/willgags)  
Organization: [Shak-Corp](https://github.com/Shak-Corp)  
Email: shashankk_daksh@protonmail.com

Space imagery courtesy of NASA (public domain).
# portfolio
