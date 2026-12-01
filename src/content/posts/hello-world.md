---
title: "Notes on search, recommender systems, NLP, and graph science"
description: "How to write posts with text, math, code, and tables. Edit or delete it."
tags: ["Search", "RecSys", "NLP", "Graph Science", "Machine Learning", "LLMs"]
date: 2026-11-30
---

This is a sample post. Write in regular Markdown.

## Math

Formulas can sit inline, like $\cos\theta$, or on their own line:

$$
\mathrm{sim}(q, d) = \frac{q \cdot d}{\lVert q \rVert \, \lVert d \rVert}
$$

## Code

```python
import numpy as np

def cosine(q: np.ndarray, d: np.ndarray) -> float:
    return float(q @ d / (np.linalg.norm(q) * np.linalg.norm(d)))
```

## Table

| Markup        | Result   |
| ------------- | -------- |
| `**bold**`    | **bold** |
| `[text](url)` | a link   |

> To keep a post unpublished, add `draft: true` at the top of the file.
