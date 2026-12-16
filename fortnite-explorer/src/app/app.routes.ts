import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { Browse } from './features/browse/browse';
import { CosmeticDetails } from './features/cosmetic-details/cosmetic-details';
import { Loadout } from './features/loadout/loadout';
import { authenticationGuard } from './authentication-guard';

export const routes: Routes = [
    {path: "login", component: Login},
    {path: "browse", component: Browse, canActivate: [authenticationGuard]},
    {path: "cosmetic-details", component: CosmeticDetails, canActivate: [authenticationGuard]},
    {path: "loadout", component: Loadout, canActivate: [authenticationGuard]},
    {path: '***', redirectTo: ''}
];
