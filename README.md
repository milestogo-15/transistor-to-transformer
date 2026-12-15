# From Transistors to Transformers.

An interactive atlas of computing history from 1400 to 2025. Explore the globe or the flat map, follow a historical trail, browse 314 milestones, try seven experiments, and play a trivia game with 12 genres.

## Run locally

Open `index.html` in a modern browser. The site has no build step. Its historical data and map geometry are bundled. The optional web fonts and linked references use the internet.

## Deploy on Vercel

Import this repository and select its root directory. The project serves static files and does not require a build command.

Coastlines use public-domain data from [Natural Earth](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). Dossiers carry evidence labels and link to historical references where available.

## Add trivia questions

Questions live in `trivia-questions.js`, grouped by genre. Each one lists a source (a dossier id from `catalog.js`, or `w:Article_name` for Wikipedia), the question, the options with the correct answer first, and a short explanation. Give each genre at least ten, because one game can use nine plus a skip. The Time machine genre builds its questions from catalogue entries that have a source. The game rules are in `trivia.js`. The sarcastic remarks after each answer are in `trivia-banter.js`.
