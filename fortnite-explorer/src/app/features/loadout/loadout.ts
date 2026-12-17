import { Component, inject } from '@angular/core';
import { LoadoutSlot } from './components/loadout-slot/loadout-slot';
import { LoadoutService } from './loadout-service';

interface LoadoutSlotView {
  id: string;
  title: string;
  emptyMessage: string;
  browseLabel: string;
  browseType: string;
  icon: string;
}

@Component({
  imports: [LoadoutSlot],
  selector: 'app-loadout',
  styleUrl: './loadout.css',
  templateUrl: './loadout.html',
})
export class Loadout {
  readonly loadout = inject(LoadoutService);
  readonly equipmentSlots: LoadoutSlotView[] = [
    { id: 'outfit', title: 'Outfit', emptyMessage: 'No outfit equipped', browseLabel: 'Browse Outfits', browseType: 'outfit', icon: 'checkroom' },
    { id: 'back-bling', title: 'Back Bling', emptyMessage: 'No back bling equipped', browseLabel: 'Browse Back Blings', browseType: 'backpack', icon: 'backpack' },
    { id: 'pickaxe', title: 'Pickaxe', emptyMessage: 'No pickaxe equipped', browseLabel: 'Browse Pickaxes', browseType: 'pickaxe', icon: 'hardware' },
    { id: 'glider', title: 'Glider', emptyMessage: 'No glider equipped', browseLabel: 'Browse Gliders', browseType: 'glider', icon: 'paragliding' },
    { id: 'wrap', title: 'Wrap', emptyMessage: 'No wrap equipped', browseLabel: 'Browse Wraps', browseType: 'wrap', icon: 'palette' },
  ];
  readonly emoteSlots: LoadoutSlotView[] = [1, 2, 3, 4, 5, 6, 7, 8].map((number) => ({
    id: `emote-${number}`,
    title: `Emote ${number}`,
    emptyMessage: 'No emote equipped',
    browseLabel: 'Browse Emotes',
    browseType: 'emote',
    icon: 'sentiment_satisfied'
  }));
}