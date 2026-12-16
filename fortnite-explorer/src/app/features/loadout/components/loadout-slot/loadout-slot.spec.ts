import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoadoutSlot } from './loadout-slot';

describe('LoadoutSlot', () => {
  let component: LoadoutSlot;
  let fixture: ComponentFixture<LoadoutSlot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadoutSlot],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadoutSlot);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
