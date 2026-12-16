import { Component, computed, inject, input } from '@angular/core';
import { CosmeticService } from '../../core/services/cosmetic.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe,RouterLink],
  selector: 'app-cosmetic-details',
  styleUrl: './cosmetic-details.css',
  templateUrl: './cosmetic-details.html',
})
export class CosmeticDetails {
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
}
