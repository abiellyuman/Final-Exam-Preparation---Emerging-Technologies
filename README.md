# Final Exam Preparation — Emerging Technologies

[Open Flight Deck on GitHub Pages](https://abiellyuman.github.io/Final-Exam-Preparation---Emerging-Technologies/)

Flight Deck turns Chapters 6–9 of the lecture PDFs into beginner-friendly lessons, worked examples, interactive graphs, and practice questions with explanations. Each lesson and lab links to the corresponding PDF.

To run the site locally, serve the `docs` directory from the repository root.

```sh
python3 -m http.server 4173 --directory docs
```

Open `http://localhost:4173/`. The site uses plain HTML, CSS, and JavaScript. To enable GitHub Pages, go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/docs`, then save. The copies under `docs/sources/` let the site open the PDFs and jump to individual pages. If you update a source PDF, update its copy there too.

Chapter progress, quiz results, and personal notes are saved in your current browser. Use **Download notes** to keep a separate copy or transfer your notes between devices.
