import { Component } from '@angular/core';
import { LoadoutSlot } from './components/loadout-slot/loadout-slot';


interface LoadoutSlotView{
  id: string;
  title: string;
  emptyMessage: string;
  browseLabel: string;
  browseLink: string;
}

@Component({
  imports: [LoadoutSlot],
  selector: 'app-loadout',
  styleUrl: './loadout.css',
  templateUrl: './loadout.html',
})
export class Loadout {
  readonly equipmentSlots: LoadoutSlotView[] = [
    { id: 'outfit', title: 'Outfit', emptyMessage: 'No outfit equipped', browseLabel: 'Browse Outfits', browseLink: '/browse/outfit' },
    { id: 'back-bling', title: 'Back Bling', emptyMessage: 'No back bling equipped', browseLabel: 'Browse Back Blings', browseLink: '/browse/backpack' },
    { id: 'pickaxe', title: 'Pickaxe', emptyMessage: 'No pickaxe equipped', browseLabel: 'Browse Pickaxes', browseLink: '/browse/pickaxe' },
    { id: 'glider', title: 'Glider', emptyMessage: 'No glider equipped', browseLabel: 'Browse Gliders', browseLink: '/browse/glider' },
    { id: 'wrap', title: 'Wrap', emptyMessage: 'No wrap equipped', browseLabel: 'Browse Wraps', browseLink: '/browse/wrap' },
  ];
  readonly emoteSlots: LoadoutSlotView[] = [1, 2, 3, 4, 5, 6, 7, 8].map((number) => ({
    id: `emote-${number}`,
    title: `Emote ${number}`,
    emptyMessage: 'No emote equipped',
    browseLabel: 'Browse Emotes',
    browseLink: '/browse/emote'
  }));
}