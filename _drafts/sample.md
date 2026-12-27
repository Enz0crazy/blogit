---
title: "Sample draft"
description: "A guide to formatting a post in Markdown."
tags: [Development, Research]
math: true
---

Copy this file to a new name in `_drafts`. Replace the title, description, tags and body.
Preview with `bundle exec jekyll serve --drafts`. When ready, move your copy to
`_posts/YYYY-MM-DD-your-title.md` with the actual publication date.

## Formatting examples

Use **bold**, *italics*, and [links]({{ '/about/' | relative_url }}).

```javascript
const square = x => x * x;
```

| x | x squared |
|---|-----------|
| 2 | 4         |
| 3 | 9         |

Keep `math: true` for equations like $$x^2$$.

$$
a^2 + b^2 = c^2
$$

Replace this example with your own image and descriptive alt text.

![A square divided into two triangles]({{ '/assets/triangle.svg' | relative_url }})
