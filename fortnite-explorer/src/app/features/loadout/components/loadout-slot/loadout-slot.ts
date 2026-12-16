import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cosmetic } from '../../../../core/models/cosmetic';

@Component({
  imports: [RouterLink],
  selector: 'app-loadout-slot',
  styleUrl: './loadout-slot.css',
  templateUrl: './loadout-slot.html',
})
export class LoadoutSlot {
  @Input({ required: true }) title = '';
  @Input({ required: true }) emptyMessage = '';
  @Input({ required: true }) browseLabel = '';
  @Input({ required: true }) browseType = '';
  @Input({ required: true }) slotId = '';
  @Input() cosmetic?: Cosmetic;
}