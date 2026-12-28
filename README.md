# Request a Baby Sitter

A babysitter request form for families in the USA and Canada. It validates
every field in the browser before accepting a request; there is no backend
or chat in this repository yet — submitting shows a confirmation message.

## Features

- **Validated request form** — hours (whole numbers, 1–1440), email, US/Canada
  phone numbers, and country-specific ZIP / postal codes are checked in
  `script.js`, with inline error and success messages.
- **Safety & privacy** — designed around high standards for both families and babysitters.
- **Flexible care** — temporary or regular childcare arrangements.
- **Dependency-free** — plain HTML, CSS and JavaScript (`index.html`, `style.css`, `script.js`).

## Tests

```bash
node --test tests/validation.test.js
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Author

**Ahmed Farag** — Computer & Telecommunication Engineering student, Mansoura National University.
[GitHub](https://github.com/bashmohandes-ahmed) · [Portfolio](https://bashmohandes-ahmedgithubio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ahmed-f-208266329/)

## License

MIT — see [LICENSE](LICENSE).
