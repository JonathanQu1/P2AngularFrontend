import { Component, computed, inject, input } from '@angular/core';
import { CosmeticService } from '../../core/services/cosmetic.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe, Location } from '@angular/common';
import { Router } from '@angular/router';
import { Cosmetic } from '../../core/models/cosmetic';
import { LoadoutService } from '../loadout/loadout-service';

@Component({
  imports: [DatePipe],
  selector: 'app-cosmetic-details',
  styleUrl: './cosmetic-details.css',
  templateUrl: './cosmetic-details.html',
})
export class CosmeticDetails {
  private location = inject(Location)
  private router = inject(Router);
  private loadout = inject(LoadoutService);
  slot = input<string>();

  private cosmeticService = inject(CosmeticService);
  id = input.required<string>();

  protected cosmetic = rxResource({
    params: () => this.id(),
    stream: ({ params }) => this.cosmeticService.getById(params),
  });

  protected notFound = computed(() => {
    const error = this.cosmetic.error();
    return error instanceof HttpErrorResponse && error.status === 404;
  });

  private cameFrom = !!this.router.currentNavigation()?.previousNavigation;

  protected goBack() {
    if(this.cameFrom) {
      this.location.back();
    } else {
      this.router.navigateByUrl('/cosmetics');
    }
  }

  addToLoadout(cosmetic: Cosmetic): void {
    const slotId = this.slot() || this.slotFor(cosmetic);
    if (!slotId) {
      return;
    }
    this.loadout.equip(slotId, cosmetic);
    this.router.navigate(['/loadout']);
  }
  
  private slotFor(cosmetic: Cosmetic): string {
    if (cosmetic.typeKey === 'emote') {
      const emoteSlots = ['emote-1', 'emote-2', 'emote-3', 'emote-4', 
                          'emote-5', 'emote-6', 'emote-7', 'emote-8'];
      return emoteSlots.find((id) => !this.loadout.item(id)) ?? 'emote-1';
    }
  
    if (cosmetic.typeKey === 'backpack') {
      return 'back-bling';
    }
  
    if (cosmetic.typeKey === 'outfit' || cosmetic.typeKey === 'pickaxe' 
        || cosmetic.typeKey === 'glider' || cosmetic.typeKey === 'wrap') {
      return cosmetic.typeKey;
    }
  
    return '';
  }
}
