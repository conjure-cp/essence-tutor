# **Es**sence **Tut**or

## Overview
Essence is a modelling language used to describe and solve constraint satisfaction problems (CSPs). 

Essence Tutor is a friendly and interactive introduction to modelling with Essence. It aims to make learning the language easier and more accessible through the lessons and practical exercises.

## Features
- Interactive lessons on Essence.
- Practical exercises with answers to enhance learning.
- Working editor to practice writing and running essence code on an actual model (Conjure/Conjure Oxide).
- Search bar for content.

## Structure
The `content` folder houses all the lesson content.

The `docs` folder contains material used in the production of the website, such as plans for content and user testing. 

Lastly, `src` contains the source code for the project. 

## To Run
Install dependencies:
`npm install`.

Start the server:
`npm run dev`.

`npm run dev` downloads `conjure.mjs` and `conjure_oxide.wasm` from the
[Conjure Oxide nightly release](https://github.com/conjure-cp/conjure-oxide/releases/tag/nightly)
if either file is missing or empty. Subsequent starts reuse both files, so
you can work offline.

Run `npm run update-conjure` to refresh both files. `npm run build` always
downloads the latest nightly. Downloads require `sh`, `curl` and `unzip`.
Git ignores both files.

The site builds on pushes to `main` and nightly at 02:00 UTC, two hours
after the scheduled start of the Conjure Oxide nightly build.

## Licence

[TODO: add licence]

<!-- This project is being produced by staff and students of University of St Andrews, and is licenced under the[](./LICENSE). -->
