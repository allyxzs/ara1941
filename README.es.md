# ara1941 · Community Supported Agriculture Box Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Convierte la caja CSA de esta semana en menú antes de que las hojas se marchiten.**

## Qué hace

Divide la caja de verduras CSA según una composición fija, ordena los artículos por vida útil, planifica dos comidas de verduras al día empezando por lo más perecedero y marca sobras, riesgo de desperdicio y huecos de proteína por dieta.

## Demo (determinista, sin conexión)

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

![Captura de pantalla](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1941 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1941 serve        # http://127.0.0.1:19410
./bin/ara1941 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1941","porta":19410}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/box` | cálculo principal, cuerpo JSON como `exemplo/box.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos centrales, validación, determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

El contenido, las vidas útiles y la porción de 180 g son estimaciones fijas, no la lista de tu granja. Revisa los productos por aspecto y olor, refrigera lo perecedero y no comas nada estropeado.

## Licencia

MIT — ver [LICENSE](LICENSE). Parte de la familia ARA (allyxzs).
