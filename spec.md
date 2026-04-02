# Craving Fever

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Full multi-section website about food cravings knowledge and interesting food facts in Gen-Z style
- **Home Page**: Hero with bold tagline, trending cravings carousel, featured Craving Tales stories
- **About Us**: Mission, team intro, and fun food facts stats
- **Craving Tales**: Grid of food facts/stories with category filters (science, culture, weird facts, etc.)
- **Craving Community**: Social feed-style section where users can share their cravings/posts; community posts with likes
- **Follow Your Feast**: Food journey tracker — log food experiences, milestones, map/activity view
- Backend: Store community posts (text + author), craving tales/facts content, and food log entries
- Gen-Z visual design: bold bubble typography, pastel-to-neon gradients, emoji accents, pill buttons, rounded cards

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend actor: store community posts (create, read, like), craving tales (predefined + fetchable), food log entries (add, read per user principal)
2. Frontend: Single-page app with smooth scroll navigation between 5 sections
3. Navigation: sticky top nav with pill CTA, section links
4. Home: hero gradient band, trending cravings carousel cards, featured stories row
5. About Us: mission statement, food fact stats, fun illustrated layout
6. Craving Tales: filterable grid of food fact story cards with colored backgrounds
7. Craving Community: social post feed with composer input, like reactions
8. Follow Your Feast: food log form + activity list + milestone tracker
9. Dark footer with social links and nav columns
