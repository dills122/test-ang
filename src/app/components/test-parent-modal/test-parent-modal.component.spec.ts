import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestParentModalComponent } from './test-parent-modal.component';

describe('TestParentModalComponent', () => {
  let component: TestParentModalComponent;
  let fixture: ComponentFixture<TestParentModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestParentModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestParentModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
