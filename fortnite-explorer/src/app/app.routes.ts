import { Routes } from '@angular/router';
import { Loadout } from './features/loadout/loadout';
import { CosmeticDetails } from './features/cosmetic-details/cosmetic-details';

export const routes: Routes = [
    {
        path:'loadout',
        component: Loadout,
    },
    {
        path:'cosmetics/:id', 
        component: CosmeticDetails
    }

];
