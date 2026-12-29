# Add the visual version to my website

My site has a box on the home page that says "You are [new here]". Add one more option, **"a visual person"**. Choosing it switches the whole site to a bold visual design: Home, Research, Work, Writing, CV and the 404 page.

The design is finished and tested. Everything is in this folder, so use the files as they are. **Don't redesign, tidy, reformat or rewrite the HTML, CSS or wording in them.** The plain site must look and work exactly as it does now, apart from the text changes in section 4.

## What's in this folder

- `pages/`: the visual version of each page (`home`, `research`, `work`, `writing`, `cv`, `404`). `%UPDATED%` marks where the "Last updated" date goes.
- `visual.css`: all of its styles.
- `visual.js`: switches between the two versions and remembers the choice on every page.
- `public/fonts/`: the Archivo font and its license.
- `public/preview.png`: the picture shown when someone shares a link.

## 1. Before you start

Commit everything as it is now with the message "Before visual version". If this isn't a git repo, copy the project (without `node_modules`) to a folder next to it.

## 2. Put the files in place

- `pages/`, `visual.css` and `visual.js` go in `src/visual/`.
- Everything inside this folder's `public/` goes in the site's `public/`.

## 3. Connect it

**How it works:** every page contains its plain version as now, plus its visual version inside a `<template>`. When the visual version is on, the script puts the template into a shadow root and hides the plain page. The shadow root keeps the two sets of styles apart, so don't replace it with ordinary markup.

Make these changes in the shared layout, so all six pages get them:

1. In the `<head>`, add this script as early as possible, so the page doesn't flash the wrong version:

```html
<script is:inline>try{if(localStorage.getItem('look')==='visual')document.documentElement.classList.add('visual')}catch{}</script>
```

2. Add this to the global styles. The font must be declared here, because browsers ignore `@font-face` inside a shadow root. It only downloads when the visual version is open.

```css
@font-face{font-family:'Archivo';src:url('/fonts/archivo.woff2') format('woff2');font-weight:100 900;font-stretch:62% 125%;font-display:swap}
.visual #plain-page,html:not(.visual) #visual-page{display:none}
```

3. Wrap everything now in the `<body>`, except scripts, in `<div id="plain-page">`. Straight after it, add the visual version:

```astro
---
import visualCss from '../visual/visual.css?raw';
const visualPages = import.meta.glob('../visual/pages/*.html', { query: '?raw', import: 'default', eager: true });
// `visual` is a new layout prop: 'home', 'research', 'work', 'writing', 'cv' or '404'.
// `updated` is the same "Last updated" date the plain footer uses.
const visualHtml = visualPages[`../visual/pages/${visual}.html`].replace('%UPDATED%', updated);
---
<div id="visual-page"></div>
<template id="visual-template" set:html={`<style>${visualCss}</style>${visualHtml}`}></template>
<script>import '../visual/visual.js';</script>
```

Adjust the import paths to where the layout is. Pass the right `visual` value from each page, including the 404 page.

4. On the home page, add `<option value="vis">a visual person</option>` as the last option in the box. Change nothing else in the box's script: `visual.js` catches this option before that script sees it.

## 4. Text changes on the plain site

The visual pages already have these.

1. **Abbasi Lab is finished, so use the past tense.** On Home and Research:
   - "I track down the errors this causes and work on reducing them." becomes "I tracked down the errors this causes and worked on reducing them."
   - "I track down these errors and work on reducing them." becomes "I tracked down these errors and worked on reducing them."
2. **The X-ray description for "not a math person" and "related to me"** becomes: "Some AI systems write a chest X-ray report by finding similar X-rays and reading their reports. Sometimes the ones they pick aren’t similar in the ways that matter. I looked for those mistakes and tried to fix them."
3. **In the plain home page's footer**, add this on a new line under "Last updated": "The design is a homage to the home pages professors and young founders made for themselves in the 1990s."

Leave the order of jobs on the plain site alone. The visual version has its own order on purpose.

## 5. Link preview picture

Add these to the `<head>` of every page, next to the existing `og:` tags. The address must be the full one.

```html
<meta property="og:image" content="https://rithwikshivnani.com/preview.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Rithwik Shivnani. Math, data science and AI safety at Berkeley. Also essays and poems.">
<meta name="twitter:card" content="summary_large_image">
```

## 6. Check your work

Run `npm run build`, fix any errors, then check these on the built site (`npm run preview`) in a browser, at 1440 and 390 pixels wide:

1. In the built HTML, the text and markup inside each `<template>` match the files in `pages/`, apart from the date.
2. "a visual person" opens the visual home page, and the line under its box reads "Here’s the same page with pictures."
3. The links at the top open the visual version of Research, Work, Writing and CV, and a reload keeps it.
4. From the visual home page, the link "Emergence AI" opens Work and scrolls to that job.
5. Any other option in the visual page's box returns to the plain home page with that option chosen.
6. "Take me back to Times New Roman" shows the plain version of the page you're on.
7. The visual pages use the Archivo font, and nothing scrolls sideways.
8. With the visual version off, every plain page looks the same as before, apart from section 4. With JavaScript off, the plain site shows.
9. A made-up address shows the 404 page, in both versions.

When it all passes, delete this `visual-version` folder. Tell me what you changed and anything that didn't match these instructions. Don't deploy or push.
