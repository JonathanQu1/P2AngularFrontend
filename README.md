# Angular Frontend App
Angular Frontend Application for Revature Training Session - Fall 2026 - Jonathan Qu, Gabriel Payne, Ameen Aghazadeh, Zachary Cimorelli

## Title
Fornite Explorer

## Chosen API
Fortnite Public API: https://fortnite-api.com/

## Login Page
When you press the sign in option in the sidebar, you will be navigated to the log in page. There you will type the correct username and password, but if you enter invalid credentials, a red error message will appear below. Otherwise you will be directed to the all items page!

## Browsing for Cosmetics (Discover)
The Discover page lives at `/browse`. It shows cosmetics from the Fortnite API as a grid of cards. No login is needed.

### Categories
The seven sidebar buttons (All Items, Outfits, Back Blings, Pickaxes, Gliders, Emotes, Wraps) all open `/browse`. Each button adds a `type` query parameter, like `/browse?type=outfit`. The page reads it as a component input. All Items has no type, so it shows everything.

### Search and Filters
- **Search:** a reactive form control that matches the cosmetic name. It is case-insensitive.
- **Rarity:** a dropdown with Common, Uncommon, Rare, Epic and Legendary.
- The type, search and rarity filters work together in one `computed` signal, so the list updates automatically.

### Load More
The page shows 50 cards first. **Load more** adds 50 more. The button hides when every matching item is showing.

### Page States
The page loads the items with `rxResource`.
- **Loading:** "Loading items..."
- **Error:** "Couldn't load items." with a **Try again** button
- **Empty:** "No items found" when nothing matches the filters

### Cards
Each card shows the image, name and rarity. Clicking a card opens `/cosmetics/:id`. The `type` query parameter is kept, so the details page knows which category the user came from. The details page also allows successfully logged-in users to equip its respective card into their loadouts.

## My Loadout
The My Loadout page has a slot for each piece of equipment and for emotes. Choosing a slot opens the matching cosmetics. On a cosmetic's page, Add to Loadout saves that item in the slot and shows it there.

## API Integration And Cosmetic Details
### Endpoints
| Purpose | Endpoint |
| --- | ---|
| Full cosmetic list | `GET /v2/cosmetics/br` |
| Single cosmetic | `GET /v2/cosmetics/br/{id}` |

`CosmeticService` provides `getById`, `getAll` and `getByType`. `getAll` is cached for the session, and `getByType` filters the cached list, so the data is only requested once per session.

### Data Model
API responses are formatted in `cosmetic-api.ts` and converted by a mapper `toCosmetic` into a `Cosmetic` model. Components never see the raw response.

**Always Present:** id, name, description, type key and label, rarity key and label, image URL, and thumbnail URL.

**Optional Fields:** set, series, introduction text, date added.

### Details Page
`/cosmetic/:id` opens the detail page for a cosmetic with that ID. The page shows loading, not found and failure states, and failures have a retry button. Optional rows are hidden when the data isn't present.
## Contributions:
- Jonathan Qu: My Loadout (Project Leader)
- Gabriel Payne: Login & Sidebar
- Ameen Aghazadeh: Discover page, browsing, search and filters
- Zachary Cimorelli: API Integration and Cosmetic Details