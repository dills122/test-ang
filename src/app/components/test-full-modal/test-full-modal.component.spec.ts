import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestFullModalComponent } from './test-full-modal.component';

describe('TestFullModalComponent', () => {
  let component: TestFullModalComponent;
  let fixture: ComponentFixture<TestFullModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestFullModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestFullModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
