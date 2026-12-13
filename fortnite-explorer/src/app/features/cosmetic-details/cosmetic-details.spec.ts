import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CosmeticDetails } from './cosmetic-details';

describe('CosmeticDetails', () => {
  let component: CosmeticDetails;
  let fixture: ComponentFixture<CosmeticDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CosmeticDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(CosmeticDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
