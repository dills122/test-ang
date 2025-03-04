import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-split-modal',
  standalone: false,
  template: `
    <h2 mat-dialog-title>Split Document</h2>
    <mat-dialog-content class="modal-content">
      <div class="page-container">
        <h3>Available Pages</h3>
        <div
          cdkDropList
          [cdkDropListData]="availablePages"
          [cdkDropListConnectedTo]="connectedDropLists"
          [id]="'availablePages'"
          class="drop-zone"
          (cdkDropListDropped)="onDrop($event)"
        >
          <div *ngFor="let page of availablePages" cdkDrag class="page-card">
            Page {{ page }}
          </div>
        </div>
      </div>

      <div class="group-container">
        <h3>Groups</h3>
        <div *ngFor="let group of groups; let i = index" class="group">
          <h4>Group {{ i + 1 }}</h4>
          <input
            matInput
            placeholder="File Name"
            [(ngModel)]="group.fileName"
          />
          <div
            cdkDropList
            [cdkDropListData]="group.pages"
            [cdkDropListConnectedTo]="connectedDropLists"
            [id]="'group-' + i"
            class="drop-zone"
            (cdkDropListDropped)="onDrop($event)"
          >
            <div *ngFor="let page of group.pages" cdkDrag class="page-card">
              Page {{ page }}
            </div>
          </div>
        </div>
        <button mat-raised-button color="primary" (click)="addGroup()">
          Add Group
        </button>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSave()">Save</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .modal-content {
        display: flex;
        gap: 16px;
      }
      .page-container,
      .group-container {
        flex: 1;
      }
      .drop-zone {
        min-height: 200px;
        border: 1px dashed #ccc;
        padding: 8px;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .page-card {
        padding: 8px 16px;
        background: #f5f5f5;
        border-radius: 4px;
        cursor: grab;
      }
      .group {
        margin-bottom: 16px;
      }
    `,
  ],
})
export class SplitModalComponent {
  availablePages: number[]; // Passed from parent component
  groups = [
    {
      fileName: '',
      pages: [] as number[],
    },
  ];

  // Dynamic list of connected drop zones
  get connectedDropLists(): string[] {
    return ['availablePages', ...this.groups.map((_, i) => 'group-' + i)];
  }

  constructor(
    public dialogRef: MatDialogRef<SplitModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { selectedPages: number[] }
  ) {
    this.availablePages = data.selectedPages;
  }

  onDrop(event: CdkDragDrop<number[]>) {
    const draggedPage = event.previousContainer.data[event.previousIndex];

    if (event.previousContainer === event.container) {
      // Reorder items within the same container
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    } else {
      // Check if the page already exists in the target group
      if (!event.container.data.includes(draggedPage)) {
        // Add the page to the target group
        event.container.data.splice(event.currentIndex, 0, draggedPage);
      } else {
        console.log(`Page ${draggedPage} already exists in the target group.`);
      }
    }

    console.log('Updated availablePages:', this.availablePages);
    console.log('Updated groups:', this.groups);
  }

  addGroup() {
    this.groups.push({ fileName: '', pages: [] });
    console.log('Group added:', this.groups);
  }

  onSave() {
    this.dialogRef.close(this.groups); // Return groups data
    console.log('Saved groups:', this.groups);
  }

  onCancel() {
    this.dialogRef.close();
    console.log('Action canceled');
  }
}
