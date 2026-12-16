import { Component, input, inject, computed } from '@angular/core';
import { CosmeticService } from '../../core/services/cosmetic.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  selector: 'app-browse',
  styleUrl: './browse.css',
  templateUrl: './browse.html',
})
export class Browse {
  type = input<string>();
  private cosmeticService = inject(CosmeticService);
  items = toSignal(this.cosmeticService.getAll());
  
  filtered = computed(() => {
  const all = this.items() ?? [];
  const t = this.type();
  return t ? all.filter(c => c.typeKey === t) : all;
});
}