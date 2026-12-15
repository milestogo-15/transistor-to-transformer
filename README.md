# From Transistors to Transformers.

An interactive atlas of computing history from 1400 to 2025. Explore the globe or the flat map, follow a historical trail, browse 314 milestones, try seven experiments, and play a trivia game with 16 genres.

## Run locally

Open `index.html` in a modern browser. The site has no build step. Its historical data and map geometry are bundled. The optional web fonts and linked references use the internet.

## Deploy on Vercel

Import this repository and select its root directory. The project serves static files and does not require a build command.

Coastlines use public-domain data from [Natural Earth](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). Dossiers carry evidence labels and link to historical references where available.

## Add trivia questions

Add one line to a genre in `trivia-bank.js`. The notes at the top of that file show the format for each kind of question: multiple choice, true or false, number slider, typed answer, put in order, match the pairs and find the connection. The last part of each line is the source, either a Wikipedia article name or `@` and a dossier id from `catalog.js`.

`trivia-questions.js` holds the genre names and some of the first questions. Time machine also builds questions from catalogue entries that have a source. The sarcastic remarks are in `trivia-banter.js`. The rules are in `trivia.js`: five points for a right answer, minus one for a wrong answer or running out of time, and nothing for a skip.

Write questions a quizzer would enjoy: give enough clues to work out the answer, build them around one surprising fact, allow only one right answer, and avoid facts that only people from one country would know.
