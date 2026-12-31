# O detector de impostores

**Português** | [English](README.en.md)

A página aprende o seu ritmo de digitar e tenta notar quando outra pessoa digita no seu lugar.

**[Abrir a página](https://jhondados.github.io/biometria-comportamental/)**

![Tela inicial de O detector de impostores](capa.png)

## A história

Uma senha pode ser contada por telefone. O jeito de digitar, não. Este projeto mede dois tempos: quanto cada tecla fica presa e o intervalo entre uma e outra.

Digite a frase seis vezes. Depois chame alguém para tentar se passar por você. O detector dá a opinião dele, mostra as pistas e **mostra também quanto erra**.

**Nada do que você digita sai do navegador.** A página não tem servidor e some com tudo quando é fechada.

## O que tem dentro

| Parte | O que mostra |
|---|---|
| Teste | O palco de digitação, o desenho do ritmo e o veredito |
| Provas | O detector testado em 51 pessoas reais |
| Vítimas | Idade, dia e hora de quem registrou golpe no Rio Grande do Sul |
| Brasil, regiões, estados, cidades e bairros | Mapas com filtros e fichas |
| Cruzamentos e previsões | O que anda junto, e o que esperar |
| Aprender, por dentro e glossário | Sete aulas, arquitetura e o código |

## Quanto ele erra

Medido com 20.400 digitações de 51 pessoas, da base pública da [Universidade Carnegie Mellon](https://www.cs.cmu.edu/~keystroke/) (Killourhy e Maxion, 2009).

| Exemplos para aprender | Erro igual |
|---|---|
| 3 | 17,9% |
| 5 | 15,5% |
| 8 | 12,2% |
| 10 | 11,3% |
| 20 | 9,9% |
| 50 | 10,7% |

O limite foi escolhido com 25 pessoas e provado nas outras 26: barra o dono em 13,4% das vezes e deixa o impostor passar em 13,6%. Sem reaprender, o dono passa a ser barrado em 25% das vezes na segunda sessão e em 59% na oitava.

Com esses erros, ele serve para **pedir mais uma prova**, e nunca para bloquear alguém sozinho.

## Ver funcionando no seu computador

A página lê arquivos de dados, então precisa de um servidor local. Com Python instalado:

```
git clone https://github.com/jhondados/biometria-comportamental.git
cd biometria-comportamental
python -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador. Não há nada para instalar: nenhuma biblioteca externa é usada.

Para rodar os testes, com Node.js 20 ou mais novo:

```
npm test
```

## De onde vêm os dados do Brasil

| Dado | Fonte | Período |
|---|---|---|
| População | IBGE, estimativas | 2026 |
| Internet em casa, idade, alfabetização, bairros | IBGE, Censo | 2022 |
| PIB por pessoa | IBGE | 2023 |
| Empresas e emprego | IBGE, Cadastro Central de Empresas | último ano publicado |
| Internet por estado | IBGE, PNAD Contínua | 2016 a 2025, sem 2020 |
| IDH municipal | PNUD, Ipea e FJP | 2010, o último por cidade |
| Pix por cidade | Banco Central | 2026 |
| Golpes por estado | Fórum Brasileiro de Segurança Pública | 2024 e 2025 |
| Golpes por cidade, hora e idade | SSP do Rio Grande do Sul | janeiro de 2024 a novembro de 2026 |
| Golpes por cidade | ISP do Rio de Janeiro | 2014 a novembro de 2026 |

São 5.571 municípios e 17.576 bairros. Os links estão na aba Fontes. A licença MIT vale para o código; os dados seguem as regras de cada fonte.

## O que os cruzamentos mostram, e o que não mostram

Vinte dados das cidades foram comparados com o golpe registrado na polícia, em três provas separadas: Rio Grande do Sul em 2024, Rio Grande do Sul em 2026 e Rio de Janeiro em 2026. Dezessete se repetiram nas três. O mais forte é a exposição digital, um índice que junta internet, uso do Pix e empresas: 0,65, 0,60 e 0,81.

- Andar junto não é causar.
- Registro na polícia não é o mesmo que golpe: há quem não registre.
- Só dois estados publicam por cidade de um jeito comparável, então isso não vale para o país inteiro.
- As previsões foram testadas no passado, e o erro de cada uma aparece ao lado dela.

Além dos dados do Brasil: a base de digitação da Carnegie Mellon. Ela não é copiada aqui; só o resultado, em `medido.json`. Para refazer a conta, baixe o arquivo e rode `node avalia.mjs DSL-StrongPasswordData.csv medido.json`.

## Limites

O teste usou uma senha em inglês e um teclado de computador. A frase da página, o seu teclado e o celular podem dar outro resultado. No celular, a tela nem sempre informa quanto a tecla ficou presa; aí valem só os intervalos.

## Segurança da página

- Uma política de conteúdo (CSP) só deixa rodar código desta pasta.
- Nenhum pedido sai para outro site: sem rastreador, fonte externa ou biblioteca externa.
- Nada é gravado no aparelho.

O desenho completo está em [docs/arquitetura.md](docs/arquitetura.md).

## Licença

Código sob [licença MIT](LICENSE). As fontes de letra usam a [SIL Open Font License](comum/fontes/OFL.txt). Feito por [Jhon Martinez](https://www.jhonmartinez.com).
