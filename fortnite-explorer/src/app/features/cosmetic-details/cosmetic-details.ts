import { Component, computed, inject, input } from '@angular/core';
import { CosmeticService } from '../../core/services/cosmetic.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Cosmetic } from '../../core/models/cosmetic';
import { LoadoutService } from '../loadout/loadout-service';

@Component({
  imports: [DatePipe,RouterLink],
  selector: 'app-cosmetic-details',
  styleUrl: './cosmetic-details.css',
  templateUrl: './cosmetic-details.html',
})
export class CosmeticDetails {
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

  addToLoadout(cosmetic: Cosmetic): void {
    const slotId = this.slot();
    if (!slotId) {
      return;
    }
    this.loadout.equip(slotId, cosmetic);
    this.router.navigate(['/loadout']);
  }
}
