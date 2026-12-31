# Architecture of The impostor detector

[Português](arquitetura.md) | **English**

## The path

```mermaid
flowchart LR
  A[Keys] --> B[Times in milliseconds]
  B --> C[Learned rhythm]
  B --> D[Distance]
  C --> D
  D --> E{Over the limit?}
  E -- no --> F[Looks like you]
  E -- yes --> G[Ask for one more proof]
```

## The files

| File | Role |
|---|---|
| `ritmo.js` | learns the rhythm and measures the distance |
| `captura.js` | reads the instants of the keys |
| `decisao.js` | how much an alarm is worth |
| `avalia.mjs` | the test with 51 people |
| `app.js` | tabs and charts |
| `conteudo.js` | lessons, glossary and sources |
| `comum/calculos.js` | statistics and forecasting |
| `comum/mapa.js` | map of Brazil |
| `comum/graficos.js` | charts |
| `comum/territorio.js` | region, state, city and neighborhood tabs |
| `en/` | the same page in English, generated from the files above |
| `dados/*.py` | data preparation |

## Risks considered

| Risk | What was done |
|---|---|
| The typed text leaking | Only the times are read; the phrase is fixed and nothing is sent |
| The rhythm, which is sensitive data, being stored | It stays only in the tab's memory, with a button to erase it |
| Someone pasting the phrase | Pasting, dragging and autofill are refused |
| Blocking people who type differently | The page always recommends another way in |
| The detector learning from the impostor | It only relearns when the person asks |

## Layers

1. **Transport:** HTTPS with TLS, provided by GitHub Pages when published.
2. **Browser:** a content policy that only accepts this folder.
3. **Page:** escaped text, no external library.
4. **Data:** only aggregated public numbers; no victim names.
5. **Quality:** automated tests with `npm test`.

## Rebuilding the data

The programs in `dados/` read the raw files from the sources, which are large and not in the repository. Download them from the links in the Sources tab. The expected folders are listed at the start of each program.
