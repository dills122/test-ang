import { Component, OnInit } from '@angular/core';
import { dumpComponentMetadata, getComponentMetadata } from './test';
import { TestMetaComponent } from './components/test-meta/test-meta.component';
import { MatDialog } from '@angular/material/dialog';
import { TestFullModalComponent } from './components/test-full-modal/test-full-modal.component';
import { DocumentExtractionModalComponent } from './components/test-doc-extraction-modal/document-extraction-modal.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'test-ang';

  constructor(private dialog: MatDialog) {}

  ngOnInit(): void {
    // dumpComponentMetadata(TestMetaComponent);
    const metadata = getComponentMetadata(TestMetaComponent);
    console.log(metadata);
  }

  openSplitModal() {
    const dialogRef = this.dialog.open(TestFullModalComponent, {
      width: '800px',
      // data: { selectedPages: this.selectedPages },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Groups created:', result);
      }
    });
  }

  extractPages(data: any, pages: any) {
    console.log('Extracting pages');
    console.log(data, pages);
  }

  openExtractionModal(): void {
    const dialogRef = this.dialog.open(DocumentExtractionModalComponent, {
      data: {
        documentName: 'test-document',
        totalPages: 5,
        extractHandler: this.extractPages.bind(this),
      },
    });
  }
}
