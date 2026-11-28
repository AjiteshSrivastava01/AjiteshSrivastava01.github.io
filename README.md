# Ajitesh Srivastava — Portfolio

A personal portfolio site. Plain HTML, CSS and JavaScript: **no build step, no installs, free hosting on GitHub Pages.**
You can edit everything right in your browser on github.com.

---

## Where things live

| To change… | Edit this file |
|---|---|
| Hero text, "open to" badge, experience, skills, email, links | `content/site.json` |
| A project's text, tags, picture | `content/projects/<project-name>.md` |
| Which projects exist and their order | `content/projects/projects.json` |
| Project photos | put them in `content/projects/images/` |
| Resume PDFs | replace the files in `resume/` (keep the same file names) |
| Colors and fonts | the `:root` block at the top of `assets/css/style.css` |

You shouldn't need to touch anything in `assets/js/` to update content.

---

## 1. Publish the site (one time, about 10 minutes)

1. **Create a GitHub account** at github.com if you don't have one. Your username becomes part of your web address.
2. **Create a repository:** click **+** (top right) → **New repository**.
   - Name it exactly **`AjiteshSrivastava01.github.io`**.
   - Set it to **Public**, then click **Create repository**.
3. **Upload the files:** on the new repo page, click **uploading an existing file**. Open the unzipped portfolio folder, select **everything inside it** (not the folder itself) and drag it onto the page. Scroll down and click **Commit changes**.
   - Check that `index.html` is at the top level of the repo, not inside a sub-folder.
   - `.nojekyll` is a hidden file. If your computer hides it, that's OK, but upload it if you can see it.
4. **Turn on Pages:** go to **Settings → Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose **main** and **/(root)**, then click **Save**.
5. Wait about a minute, then visit **`https://ajiteshsrivastava01.github.io`**. 🎉
6. Link previews are already set up for `ajiteshsrivastava01.github.io`. If you ever move the site to another address, update the `og:image` line near the top of `index.html`, `projects.html`, `project.html` and `404.html`.

After this, **any change you commit goes live in about a minute.** (If you don't see it, do a hard refresh: Ctrl+Shift+R, or Cmd+Shift+R on Mac.)

---

## 2. Edit something

1. Open the file on github.com and click the **pencil icon** (Edit).
2. Make your change.
3. Click **Commit changes**.

---

## 3. Add a new project

**Step 1. Create the file.** In `content/projects/`, click **Add file → Create new file**. Name it with lowercase words and dashes, ending in `.md`, e.g. `line-follower-robot.md`. Paste this in and fill it out:

```markdown
---
title: Line-Following Robot
summary: One or two sentences shown on the project card.
tags: [Hardware, Embedded]
tools: [C++, Arduino, KiCad]
date: Spring 2027
org: Carnegie Mellon University
status: In progress
art: pcb
featured: false
---

## Overview

What it is and why you built it.

## What I did

- Bullet points work like this.
- **Bold** with two stars on each side.

![A photo of the robot](images/line-robot.jpg)

## What I learned

…
```

**Step 2. List it.** Open `content/projects/projects.json` and add the file name (without `.md`) where you want it in the order:

```json
[
  "line-follower-robot",
  "auv-buck-converter",
  ...
]
```

Every name needs quotes, and every line except the last needs a comma.

**Step 3 (optional). Add photos.** Upload them into `content/projects/images/`. Use one as the card picture by adding `cover: images/your-photo.jpg` to the box at the top of the project file, and show others in the write-up with `![description](images/your-photo.jpg)`. Photos around 1600px wide are plenty.

### Fields for the box at the top of a project file

| Field | What it does | Example |
|---|---|---|
| `title` | Project name | `title: AUV Buck Converter PCB` |
| `summary` | Text on the card and under the title | `summary: Power stage for…` |
| `tags` | Filter buttons on the Projects page. New tags create new buttons automatically. | `tags: [Hardware, FPGA]` |
| `tools` | Shown on the card and in the side panel | `tools: [Altium Designer, BOM]` |
| `date` | Shown in the side panel | `date: Fall 2026` |
| `org`, `role` | Where / in what role | `org: Carnegie Mellon University` |
| `status` | Orange badge (leave it out when the project is done) | `status: In progress` |
| `featured` | `true` shows it on the home page (the first featured project gets the big card) | `featured: true` |
| `cover` | A photo that replaces the generated graphic | `cover: images/board.jpg` |
| `art` | Which generated graphic to use if there's no photo | `art: pipeline` |
| `artLabels` | Box labels for the `pipeline` graphic (up to 4) | `artLabels: [IN, FILTER, FFT, OUT]` |
| `stat`, `statLabel` | A big highlighted number on the card | `stat: ~99%` |
| `repo`, `demo` | Links shown in the side panel | `repo: https://github.com/…` |
| `hidden` | `true` hides the project without deleting it | `hidden: true` |

**`art` options:** `pcb` (circuit board) · `pipeline` (FPGA/data path) · `analog` (amplifier and waveforms) · `wing` (FEA stress plot) · `detect` (computer-vision boxes) · `mesh` (3D/shader) · `chess` (bitboard) · `data` (documents → table)

---

## 4. Common edits in `content/site.json`

- **Hide the "Open to…" badge:** set `"badge": ""`.
- **Change the "Now building" card:** edit `hero → nowBuilding`.
- **Add a job:** copy one `{ … }` block inside `"experience"`, paste it at the top, and edit it. Put a comma between blocks. `dot` can be `orange`, `blue`, `magenta`, `cyan` or `violet`.
- **Add a link (e.g. GitHub):** add `{ "label": "GitHub", "url": "https://github.com/you" }` to `"links"`. It appears in the contact section and in the ⌘K search.

**JSON is picky.** Text goes in "double quotes", items are separated by commas, and the last item in a list has no comma after it. If the site shows an orange "has an error" banner after an edit, look for a missing or extra comma near what you just changed.

---

## 5. Preview on your own computer (optional)

Opening `index.html` by double-clicking won't load the content, because browsers block that for safety. Instead, either:
- run `python3 -m http.server` inside the folder and open http://localhost:8000, or
- open the folder in VS Code and use the **Live Server** extension.

---

## Features

- **⌘K / Ctrl+K** (or the `/` key) opens a quick search for pages, projects, resumes and links.
- **Filter links** can be shared directly, e.g. `projects.html?tag=FPGA`.
- **Animations** pause when off-screen, and switch off for visitors who have turned on "reduce motion".
- Works on phones, tablets and desktops.

## Custom domain (optional, later)

Buy a domain (about $10–15/year), then add it under **Settings → Pages → Custom domain** and follow GitHub's instructions. Nothing else on the site needs to change.

---

Markdown rendering uses [marked](https://github.com/markedjs/marked) (MIT license, included in `assets/vendor/`). Fonts: Space Grotesk, Inter, JetBrains Mono (Google Fonts).
