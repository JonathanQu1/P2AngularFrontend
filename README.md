# Angular Frontend App
Angular Frontend Application for Revature Training Session - Fall 2026 - Jonathan Qu, Gabriel Payne, Ameen Aghazadeh, Zachary Cimorelli

## Title
Fornite Explorer

## Chosen API
Fortnite Public API: https://fortnite-api.com/

## Login Page
When you press the sign in option in the sidebar, you will be navigated to the log in page. There you will type the correct username and password, but if you enter invalid credentials, a red error message will appear below. Otherwise you will be directed to the all items page!

## Browsing for Cosmetics
When you press options from All Items to Wraps, you will encounter a 2D grid library of cosmetics along with filtering options such as the search bar in the header. There you can select a cosmetic that you can read info about and/or equip to your loadout.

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
- Ameen Aghazadeh: ???
- Zachary Cimorelli: API Integration and Cosmetic Details