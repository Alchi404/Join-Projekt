import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubtaskEditor } from './subtask-editor';

describe('SubtaskEditor', () => {
  let component: SubtaskEditor;
  let fixture: ComponentFixture<SubtaskEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubtaskEditor],
    }).compileComponents();

    fixture = TestBed.createComponent(SubtaskEditor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
