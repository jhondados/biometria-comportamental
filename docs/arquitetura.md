# Arquitetura de O detector de impostores

**Português** | [English](arquitetura.en.md)

## O caminho

```mermaid
flowchart LR
  A[Teclas] --> B[Tempos em milésimos]
  B --> C[Ritmo aprendido]
  B --> D[Distância]
  C --> D
  D --> E{Passou do limite?}
  E -- não --> F[Parece você]
  E -- sim --> G[Pedir mais uma prova]
```

## Os arquivos

| Arquivo | Papel |
|---|---|
| `ritmo.js` | aprende o ritmo e mede a distância |
| `captura.js` | lê os instantes das teclas |
| `decisao.js` | quanto vale um alarme |
| `avalia.mjs` | o teste com 51 pessoas |
| `app.js` | abas e gráficos |
| `conteudo.js` | aulas, glossário e fontes |
| `comum/calculos.js` | estatística e previsão |
| `comum/mapa.js` | mapa do Brasil |
| `comum/graficos.js` | gráficos |
| `comum/territorio.js` | abas de região, estado, cidade e bairro |
| `en/` | a mesma página em inglês, gerada a partir dos arquivos acima |
| `dados/*.py` | preparo dos dados |

## Riscos pensados

| Risco | O que foi feito |
|---|---|
| O texto digitado vazar | Só os tempos são lidos; a frase é fixa e nada é enviado |
| O ritmo, que é dado sensível, ficar guardado | Fica só na memória da aba, com botão de apagar |
| Alguém colar a frase | Colar, arrastar e sugestão automática são recusados |
| Barrar quem digita diferente | A página recomenda sempre outro caminho |
| O detector aprender com o impostor | Só reaprende quando a pessoa pede |

## Camadas

1. **Transporte:** HTTPS com TLS, dado pelo GitHub Pages quando publicado.
2. **Navegador:** política de conteúdo que só aceita a própria pasta.
3. **Página:** textos escapados, sem biblioteca externa.
4. **Dados:** só números agregados e públicos; nenhum nome de vítima.
5. **Qualidade:** testes automáticos com `npm test`.

## Refazer os dados

Os programas em `dados/` leem os arquivos brutos das fontes, que são grandes e não estão no repositório. Baixe-os pelos links da aba Fontes. As pastas esperadas aparecem no começo de cada programa.
