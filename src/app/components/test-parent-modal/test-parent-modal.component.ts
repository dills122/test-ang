import { MatDialog } from '@angular/material/dialog';
import { Component } from '@angular/core';
import { SplitModalComponent } from '../test-modal/test-modal.component';

@Component({
  selector: 'app-document-splitter',
  template: `<button mat-raised-button (click)="openSplitModal()">
    Split Document
  </button>`,
  standalone: false,
})
export class DocumentSplitterComponent {
  selectedPages = [1, 2, 3, 4, 5]; // Mock data for selected pages

  constructor(private dialog: MatDialog) {}

  openSplitModal() {
    const dialogRef = this.dialog.open(SplitModalComponent, {
      width: '800px',
      data: { selectedPages: this.selectedPages },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Groups created:', result);
      }
    });
  }
}
