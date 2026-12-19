# Archana DS, interior design portfolio

Static site: plain HTML, CSS and JavaScript, no build step. Pushing to GitHub updates the live site.

## Add project images

1. Upload the images to `images/projects/2bhk-residence/` or `images/projects/cafe-interior/`.
2. List them in `media.json` in the same folder. Groups left empty stay hidden.

```json
{
  "drawings": [{ "file": "floor-plan.png", "title": "Floor plan", "why": "One line on the main decision" }],
  "compare": [{ "before": "kitchen-model.png", "after": "kitchen-render.jpg", "title": "Kitchen" }],
  "renders": [{ "file": "living-room.jpg", "title": "Living room" }],
  "moodboard": [],
  "boq": []
}
```
