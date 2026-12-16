import { Routes } from '@angular/router';
import { Loadout } from './features/loadout/loadout';
import { CosmeticDetails } from './features/cosmetic-details/cosmetic-details';
import { Browse } from './features/browse/browse';

export const routes: Routes = [
    {
        path:'loadout',
        component: Loadout,
    },
    {
        path:'cosmetics/:id', 
        component: CosmeticDetails
    },
    {
        path: 'browse/:type',
        component: Browse,
      }
];
