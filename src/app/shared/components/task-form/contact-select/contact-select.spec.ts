import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactSelect } from './contact-select';

describe('ContactSelect', () => {
  let component: ContactSelect;
  let fixture: ComponentFixture<ContactSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSelect],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactSelect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
