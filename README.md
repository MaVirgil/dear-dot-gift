# Dear
Dear is a web app that helps you keep track of the people you want to buy gifts for, the occasions you give them on, and your gift ideas for each individual person.
For when you don't just want to give them something from their wishlist.

## Stack
The backend consists of an [Express.js](https://expressjs.com/) server that exposes API endpoints, validates input with [Zod](https://zod.dev/) serves the client-side app as a static bundle, and communicates with it using [socket.io](https://socket.io/) sockets.

Persistence uses node:sqlite (requires node v. 22.5 or later), and sessions on the backend use [express-session](https://github.com/expressjs/session) with a custom SQLite store.

The client-side app is made with [Svelte 5](https://svelte.dev/), and built into a static bundle using [Vite](https://vite.dev/).



## Project Structure
This repository is structured as a monorepo, containing directories for both the [frontend](./frontend/) and [backend](./backend/), each with their own ``package.json`` files, defining each domain's dependencies and NPM scripts. The root-level ``package.json`` defines project-wide dev-dependencies, and NPM-scripts for building and running the whole system.

## Getting started
Clone the repository and run ``npm install`` in the root directory to install all necessary dependencies.

Fill out all required values from ``.env.example`` in a new ``.env`` file.

The following npm scripts are available at the root level of the project:

### Setting up the database

- ``npm run dbInit``: initialize the database

- ``npm run dbInit:seed``: initialize the database and seed it with test data (includes the TEST_USER as defined in environment variables)

*note:* these two commands can be run with the ``-y`` flag to bypass manual confirmation

### Running the app

- ``npm start``: builds the frontend and serves it statically through the backend

- ``npm run dev``: runs the frontend on a vite dev-server with hot-module-replacement, proxies api calls to backend. Backend runs with hot-reloading

- ``npm run dev:host``: same as ``dev`` but vite dev-server is served on your local network. Useful for testing on smartphones or other devices.

- ``npm run dev:build``: builds the frontend and serves it statically on the backend. frontend is rebuilt on code-changes, and backend hot-reloads.