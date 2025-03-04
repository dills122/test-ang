import {
  Component,
  Inject,
  OnInit,
  ChangeDetectionStrategy,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { debounceTime } from 'rxjs/operators';

export interface DocumentExtractionData {
  documentName: string;
  totalPages: number;
  extractHandler: (filename: string, pageRange: number[]) => void;
}

interface ExtractionFormGroup {
  filename: FormControl<string>;
  pageRange: FormControl<string>;
  rangeType: FormControl<'all' | 'custom'>;
}

@Component({
  standalone: false,
  selector: 'app-document-extraction-modal',
  templateUrl: './document-extraction-modal.component.html',
  styleUrls: ['./document-extraction-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentExtractionModalComponent implements OnInit {
  extractionForm!: FormGroup<ExtractionFormGroup>;
  isProcessing = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<DocumentExtractionModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DocumentExtractionData
  ) {}

  ngOnInit(): void {
    // Initialize form with validators
    this.extractionForm = this.fb.group({
      filename: new FormControl(this.getDefaultFilename(), {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.pattern(/^[^\\/:*?"<>|]+$/),
        ],
      }),
      pageRange: new FormControl('', { nonNullable: true }),
      rangeType: new FormControl('all' as 'all' | 'custom', {
        nonNullable: true,
      }),
    }) as FormGroup<ExtractionFormGroup>;

    // Add debounce to page range validation
    this.extractionForm
      .get('pageRange')
      ?.valueChanges.pipe(debounceTime(300))
      .subscribe(() => {
        this.updatePageRangeValidation();
      });

    // Listen for range type changes
    this.extractionForm.get('rangeType')?.valueChanges.subscribe((value) => {
      this.updatePageRangeValidation();
    });
  }

  updatePageRangeValidation(): void {
    const pageRangeControl = this.extractionForm.get('pageRange');
    const rangeType = this.extractionForm.get('rangeType')?.value;

    if (rangeType === 'all') {
      pageRangeControl?.clearValidators();
    } else {
      pageRangeControl?.setValidators([
        Validators.required,
        this.createPageRangeValidator(this.data.totalPages),
      ]);
    }
    pageRangeControl?.updateValueAndValidity({ emitEvent: false });
  }

  getDefaultFilename(): string {
    // Create a default filename based on original with "-extract" suffix
    const originalName = this.data.documentName || 'document';
    const nameWithoutExt = originalName.replace(/\.[^/.]+$/, '');
    return `${nameWithoutExt}-extract`;
  }

  createPageRangeValidator(totalPages: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return { required: true };
      }

      // Validate page range pattern (e.g., "1-5, 7, 10-12")
      const pattern = /^(\d+(-\d+)?)(,\s*\d+(-\d+)?)*$/;
      if (!pattern.test(value)) {
        return { pattern: true };
      }

      // Check if the page numbers are valid (within document range)
      const ranges = value.split(',').map((r: string) => r.trim());
      for (const range of ranges) {
        if (range.includes('-')) {
          const [start, end] = range.split('-').map(Number);
          if (start > end) {
            return { invalidRange: true };
          }
          if (start < 1 || end > totalPages) {
            return { outOfBounds: true };
          }
        } else {
          const pageNum = Number(range);
          if (pageNum < 1 || pageNum > totalPages) {
            return { outOfBounds: true };
          }
        }
      }

      return null;
    };
  }

  getPageNumbers(): number[] {
    const rangeType = this.extractionForm.get('rangeType')?.value;

    if (rangeType === 'all') {
      return Array.from({ length: this.data.totalPages }, (_, i) => i + 1);
    }

    const pageRangeValue = this.extractionForm.get('pageRange')?.value || '';
    if (!pageRangeValue) {
      return [];
    }

    const result: number[] = [];
    const ranges = pageRangeValue.split(',').map((r: string) => r.trim());

    for (const range of ranges) {
      if (range.includes('-')) {
        const [start, end] = range.split('-').map(Number);
        for (let i = start; i <= end; i++) {
          result.push(i);
        }
      } else {
        result.push(Number(range));
      }
    }

    // Remove duplicates and sort
    return [...new Set(result)].sort((a, b) => a - b);
  }

  onSubmit(): void {
    if (this.extractionForm.invalid) {
      this.extractionForm.markAllAsTouched();
      return;
    }

    try {
      this.isProcessing = true;
      const filename = `${this.extractionForm.get('filename')?.value}.pdf`;
      const pageNumbers = this.getPageNumbers();

      // Call the extraction handler function passed in dialog data
      this.data.extractHandler(filename, pageNumbers);
      this.dialogRef.close();
    } catch (error) {
      console.error('Error during extraction:', error);
      this.isProcessing = false;
      // You could add a MatSnackBar here to show an error message
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
