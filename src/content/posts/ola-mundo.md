---
title: "Olá, mundo (post de exemplo)"
description: "Como escrever posts com texto, matemática, código e tabelas. Edite ou apague."
date: 2026-11-30
---

Este é um post de exemplo. Escreva em Markdown normalmente.

## Matemática

Fórmulas podem ficar no meio do texto, como $\cos\theta$, ou em destaque:

$$
\mathrm{sim}(q, d) = \frac{q \cdot d}{\lVert q \rVert \, \lVert d \rVert}
$$

## Código

```python
import numpy as np

def cosine(q: np.ndarray, d: np.ndarray) -> float:
    return float(q @ d / (np.linalg.norm(q) * np.linalg.norm(d)))
```

## Tabela

| Marcação        | Resultado          |
| --------------- | ------------------ |
| `**negrito**`   | **negrito**        |
| `[texto](url)`  | um link            |

> Para guardar um texto sem publicar, adicione `draft: true` no topo do arquivo.
