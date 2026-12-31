# The impostor detector

[Português](README.md) | **English**

The page learns your typing rhythm and tries to notice when someone else types in your place.

**[Open the page](https://jhondados.github.io/biometria-comportamental/en/)**

![Opening screen of The impostor detector](en/capa.png)

## The story

A password can be told over the phone. The way you type cannot. This project measures two times: how long each key stays down and the gap between one key and the next.

Type the phrase six times. Then call someone to try to pass for you. The detector gives its opinion, shows the clues and **also shows how often it is wrong**.

**Nothing you type leaves the browser.** The page has no server and everything disappears when it is closed.

## What is inside

| Part | What it shows |
|---|---|
| Test | The typing stage, the drawing of the rhythm and the verdict |
| Trials | The detector tested on 51 real people |
| Victims | Age, day and hour of those who reported a scam in Rio Grande do Sul |
| Brazil, regions, states, cities and neighborhoods | Maps with filters and profiles |
| Crossings and forecasts | What moves together, and what to expect |
| Learn, inside and glossary | Seven lessons, architecture and the code |

## How often it is wrong

Measured with 20,400 typings by 51 people, from the public dataset of [Carnegie Mellon University](https://www.cs.cmu.edu/~keystroke/) (Killourhy and Maxion, 2009).

| Examples to learn from | Equal error |
|---|---|
| 3 | 17.9% |
| 5 | 15.5% |
| 8 | 12.2% |
| 10 | 11.3% |
| 20 | 9.9% |
| 50 | 10.7% |

The limit was chosen with 25 people and proved on the other 26: it blocks the owner 13.4% of the time and lets the impostor through 13.6% of the time. Without relearning, the owner starts being blocked 25% of the time in the second session and 59% in the eighth.

With these errors, it is good for **asking for one more proof**, and never for blocking someone on its own.

## Run it on your computer

The page reads data files, so it needs a local server. With Python installed:

```
git clone https://github.com/jhondados/biometria-comportamental.git
cd biometria-comportamental
python -m http.server 8000
```

Then open `http://localhost:8000/en/` in the browser. There is nothing to install: no external library is used.

To run the tests, with Node.js 20 or newer:

```
npm test
```

## Where the data about Brazil comes from

| Data | Source | Period |
|---|---|---|
| Population | IBGE, estimates | 2026 |
| Home internet, age, literacy, neighborhoods | IBGE, Census | 2022 |
| GDP per person | IBGE | 2023 |
| Companies and jobs | IBGE, Central Register of Companies | latest year published |
| Internet by state | IBGE, PNAD Contínua | 2016 to 2025, without 2020 |
| Municipal HDI | UNDP, Ipea and FJP | 2010, the latest by city |
| Pix by city | Central Bank of Brazil | 2026 |
| Scams by state | Brazilian Forum on Public Safety | 2024 and 2025 |
| Scams by city, hour and age | Rio Grande do Sul public safety department (SSP) | January 2024 to November 2026 |
| Scams by city | Rio de Janeiro Public Safety Institute (ISP) | 2014 to November 2026 |

That is 5,571 municipalities and 17,576 neighborhoods. The links are in the Sources tab. The MIT license covers the code; the data follows the rules of each source.

## What the crossings show, and what they do not

Twenty figures about the cities were compared with scams reported to the police, in three separate tests: Rio Grande do Sul in 2024, Rio Grande do Sul in 2026 and Rio de Janeiro in 2026. Seventeen repeated in all three. The strongest is digital exposure, an index that joins internet, Pix use and companies: 0.65, 0.60 and 0.81.

- Moving together is not causing.
- A police report is not the same as a scam: some people never report.
- Only two states publish by city in a comparable way, so this does not hold for the whole country.
- The forecasts were tested on the past, and the error of each one appears beside it.

Besides the data about Brazil: the Carnegie Mellon typing dataset. It is not copied here; only the result is, in `medido.json`. To redo the math, download the file and run `node avalia.mjs DSL-StrongPasswordData.csv medido.json`.

## Limits

The test used an English password and a computer keyboard. The phrase on the page, your keyboard and a phone may give another result. On a phone, the screen does not always tell how long the key stayed down; then only the gaps count.

## Page security

- A content policy (CSP) only lets code from this folder run.
- No request goes to another site: no tracker, external font or external library.
- Nothing is written to the device.

The full design is in [docs/arquitetura.en.md](docs/arquitetura.en.md). File names and code comments are in Portuguese.

## License

Code under the [MIT license](LICENSE). The fonts use the [SIL Open Font License](comum/fontes/OFL.txt). Made by [Jhon Martinez](https://www.jhonmartinez.com).
