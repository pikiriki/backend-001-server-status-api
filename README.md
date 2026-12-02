# Server Status API

A minimal Express.js backend that tells a client whether the server is running.

## Built with

- [Node.js](https://nodejs.org/) 18 or later
- [Express.js](https://expressjs.com/) 5
- npm

## Project structure

```
.
├── server.js           # Server entry point
├── package.json        # Project metadata, scripts and dependencies
├── package-lock.json   # Exact installed dependency versions
├── .gitignore
└── README.md
```

## Getting started

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The terminal shows:

```
Server is listening on http://localhost:3000
```

Stop the server by pressing `Ctrl + C` in the same terminal.

## API

### `GET /status`

Returns a plain-text message confirming the server is running.

| Status | Body                |
| ------ | ------------------- |
| `200`  | `Server is running` |

Any route that is not defined returns `404 Not Found`.

## Verifying it works

With the server running, open a second terminal:

```bash
curl -i http://localhost:3000/status
```

Expected output includes:

```
HTTP/1.1 200 OK
...
Server is running
```

Check an undefined route:

```bash
curl -i http://localhost:3000/unknown
```

Expected status: `HTTP/1.1 404 Not Found`.

You can also open http://localhost:3000/status in a browser.

After stopping the server with `Ctrl + C`, the same `curl` command fails with a connection error.
