import { Component, input, inject, computed, signal } from '@angular/core';
import { CosmeticService } from '../../core/services/cosmetic.service';
import { toSignal, rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-browse',
  styleUrl: './browse.css',
  templateUrl: './browse.html',
})
export class Browse {
  type = input<string>();
  private cosmeticService = inject(CosmeticService);
  
  items = rxResource({
  stream: () => this.cosmeticService.getAll()
  })  
  search = new FormControl('', { nonNullable: true });
  searchText = toSignal(this.search.valueChanges, { initialValue: '' });

  rarity = new FormControl('', { nonNullable: true });
  rarityText = toSignal(this.rarity.valueChanges, { initialValue: '' });

  filtered = computed(() => {
  const all = this.items.value() ?? [];
  const t = this.type();
  const s = this.searchText().toLowerCase();
  const r = this.rarityText();
  return all
    .filter(c => !t || c.typeKey === t)
    .filter(c => c.name.toLowerCase().includes(s))
    .filter(c => !r || c.rarityKey === r);
});
  shown = signal(50);
  loadMore() {
    this.shown.update(x => (x+50))
}
}