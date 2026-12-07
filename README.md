# Markdown Table Formatter

Align Markdown table columns while preserving escaped pipes and code spans.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Format table** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Paste one table with a heading row and a hyphen separator row. Alignment markers, escaped pipes, and inline code spans are retained. The tool measures Unicode code points rather than terminal display cells.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

## License

MIT. See [LICENSE](LICENSE).
