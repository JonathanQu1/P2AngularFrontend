import { Component } from '@angular/core';
import { LoadoutSlot } from './components/loadout-slot/loadout-slot';

interface LoadoutSlotView{
  id: string;
  title: string;
  emptyMessage: string;
  browseLabel: string;
}

@Component({
  imports: [LoadoutSlot],
  selector: 'app-loadout',
  styleUrl: './loadout.css',
  templateUrl: './loadout.html',
})
export class Loadout {
  readonly equipmentSlots: LoadoutSlotView[] = [
    { id: 'outfit', title: 'Outfit', emptyMessage: 'No outfit equipped', browseLabel: 'Browse Outfits' },
    { id: 'back-bling', title: 'Back Bling', emptyMessage: 'No back bling equipped', browseLabel: 'Browse Back Blings' },
    { id: 'pickaxe', title: 'Pickaxe', emptyMessage: 'No pickaxe equipped', browseLabel: 'Browse Pickaxes' },
    { id: 'glider', title: 'Glider', emptyMessage: 'No glider equipped', browseLabel: 'Browse Gliders' },
    { id: 'wrap', title: 'Wrap', emptyMessage: 'No wrap equipped', browseLabel: 'Browse Wraps' },
  ];
  readonly emoteSlots: LoadoutSlotView[] = [1, 2, 3, 4, 5, 6, 7, 8].map((number) => ({
    id: `emote-${number}`,
    title: `Emote ${number}`,
    emptyMessage: 'No emote equipped',
    browseLabel: 'Browse Emotes',
  }));
}