# ara1941 · Community Supported Agriculture Box Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Transforme a caixa da CSA desta semana em cardápio antes que as folhas murchem.**

## O que faz

Divide a caixa de vegetais da CSA por uma composição fixa, ordena os itens pela validade, planeja duas refeições de vegetais por dia começando pelos mais perecíveis e sinaliza sobras, risco de desperdício e lacunas de proteína por dieta.

## Demo (determinística, offline)

```bash
./bin/ara1941 demo
./bin/ara1941 box exemplo/box.json
```

```json
{
  "box_kg": 8,
  "servings": 44,
  "meals_planned": 10,
  "kg_per_person_day": 0.8,
  "use_first": "leafy greens, herbs, tomatoes",
  "menu": "Day 1: greens and herb stir-fry + herb omelette or chimichurri | Day 2: tomato and zucchini pasta sauce + zucchini fritters | Day 3: stuffed peppers + cabbage slaw and soup | Day 4: roasted carrots with herbs + caramelised onion tart | Day 5: potato and cabbage bake + greens and herb stir-fry",
  "leftover_kg": 4.4,
  "waste_risk_pct": 55,
  "warnings": [
    "use_greens_first",
    "box_too_big",
    "add_protein"
  ]
}
```

![Captura de tela](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1941 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1941 serve        # http://127.0.0.1:19410
./bin/ara1941 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês por padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1941","porta":19410}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/box` | cálculo principal, corpo JSON como `exemplo/box.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos centrais, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Conteúdo da caixa, validades e a porção de 180 g de vegetais são estimativas fixas de planejamento, não a lista da sua fazenda. Confira os produtos pelo aspecto e cheiro, refrigere os perecíveis e não coma nada estragado.

## Licença

MIT — veja [LICENSE](LICENSE). Parte da família ARA (allyxzs).
