---
title: 'Where medical image retrieval fails'
order: 2
kind: paper
---

Some systems write a chest X-ray report by first looking up similar images, and they often use a vision-language model like CLIP to decide what counts as similar. If CLIP misses a difference between two X-rays, so does the system. I tracked down these errors and worked on reducing them. With the Abbasi Lab at UCSF.
