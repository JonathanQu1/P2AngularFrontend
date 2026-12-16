import { Injectable, signal } from '@angular/core';
import { Cosmetic } from '../../core/models/cosmetic';

@Injectable({ providedIn: 'root' })
export class LoadoutService {
  private readonly slots = signal<Record<string, Cosmetic>>({});

  item(slotId: string): Cosmetic | undefined {
    return this.slots()[slotId];
  }

  equip(slotId: string, cosmetic: Cosmetic): void {
    this.slots.update((current) => {
        const newSlots = { ...current };
        newSlots[slotId] = cosmetic;
        return newSlots;
      });
  }
}