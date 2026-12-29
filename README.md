# Code Converter

A small Express and EJS app for converting a few common JavaScript and Python
syntax patterns.

## Run

```sh
npm install
npm start
```

Open <http://localhost:3000>.

## Test

```sh
npm test
```

The converter handles simple variable assignments, `console.log`/`print`
statements, and single-line comments. Other lines are left unchanged, so this
is a learning/demo tool rather than a full language transpiler.
