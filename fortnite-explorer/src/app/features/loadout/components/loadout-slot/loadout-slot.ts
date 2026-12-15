import { Component, Input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-loadout-slot',
  styleUrl: './loadout-slot.css',
  templateUrl: './loadout-slot.html',
})
export class LoadoutSlot {
  @Input({ required: true}) title = '';
  @Input({ required: true }) emptyMessage = '';
  @Input({ required: true }) browseLabel = ''
}
