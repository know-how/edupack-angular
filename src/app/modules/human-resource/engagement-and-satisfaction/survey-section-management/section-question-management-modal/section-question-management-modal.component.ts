import {Component, inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog, MatDialogActions, MatDialogClose, MatDialogContent,
  MatDialogRef, MatDialogTitle,
} from '@angular/material/dialog';
import {FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ToastrService} from 'ngx-toastr';
import {HumanResourceEngagementAnswerCategoryInterface, HumanResourceEngagementQuestionInterface, HumanResourceEngagementSectionInterface} from '../../interfaces';
import {
  MatCell, MatCellDef,
  MatColumnDef, MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef,
  MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from '@angular/material/table';
import { AbstractControl } from '@angular/forms';
import { SelectionModel } from '@angular/cdk/collections';
import {forkJoin} from "rxjs";
import {SurveyAnswerCategoryService, SurveyQuestionService} from "../../../services";
import {QuestionType} from "../../interfaces/enums/EngagementEnums";
import {ConfirmationDialogComponent} from "../../../../../utilities";
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatSlideToggle} from "@angular/material/slide-toggle";
import {MatOption, MatSelect} from "@angular/material/select";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatInput} from "@angular/material/input";

@Component({
  selector: 'app-section-question-management-modal',
  standalone: true,
  templateUrl: './section-question-management-modal.component.html',
  styleUrls: ['./section-question-management-modal.component.scss'],
  imports: [
    ReactiveFormsModule, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButton, MatIcon,
    MatTable, MatColumnDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatCellDef, MatHeaderCellDef,
    MatHeaderRowDef, MatRowDef, MatCheckbox, MatFormField, MatLabel, MatInput, MatSelect, MatOption,
    MatSlideToggle, MatIconButton, MatProgressSpinner,
  ],
})
export class SectionQuestionManagementModalComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly toastr = inject(ToastrService);
  private readonly questionService = inject(SurveyQuestionService);
  private readonly answerCategoryService = inject(SurveyAnswerCategoryService);
  public dialogRef = inject(MatDialogRef<SectionQuestionManagementModalComponent>);
  public data: { section: HumanResourceEngagementSectionInterface } = inject(MAT_DIALOG_DATA);
  private readonly dialog = inject(MatDialog);

  section!: HumanResourceEngagementSectionInterface;
  questionForm!: FormGroup;
  dataSource = new MatTableDataSource<AbstractControl>([]);
  selection = new SelectionModel<AbstractControl>(true, []);
  displayedColumns: string[] = ['select', 'question', 'details', 'actions'];

  questionTypes = Object.values(QuestionType).filter(key => isNaN(Number(key)));
  answerCategories: HumanResourceEngagementAnswerCategoryInterface[] = [];
  isLoading = true;
  QuestionType = QuestionType;

  ngOnInit(): void {
    this.section = this.data.section;
    this.questionForm = this.formBuilder.group({
      questions: this.formBuilder.array([])
    });
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.isLoading = true;
    forkJoin({
      questions: this.questionService.getQuestionsBySection(this.section.id!),
      categories: this.answerCategoryService.findAll()
    }).subscribe({
      next: ({ questions, categories }) => {
        this.answerCategories = categories;
        questions.forEach(q => this.addQuestionRow(q));
        this.updateDataSource();
        this.isLoading = false;
      },
      error: (err) => {
        this.toastr.error('Failed to load initial data.');
        this.isLoading = false;
      }
    });
  }

  get questionsFormArray(): FormArray {
    return this.questionForm.get('questions') as FormArray;
  }

  getMatrixOptions(questionControl: AbstractControl): FormArray {
    return questionControl.get('matrixOptions') as FormArray;
  }

  supportsAnswerCategory(type: any): boolean {
    console.log("Supports:::"+ QuestionType[QuestionType.CheckBox])
    return [QuestionType[QuestionType.CheckBox], QuestionType[QuestionType.MultipleChoice], QuestionType[QuestionType.Dropdown]].includes(type);
  }

  createQuestionFormGroup(question?: HumanResourceEngagementQuestionInterface): FormGroup {
    const formGroup = this.formBuilder.group({
      id: [question?.id || null],
      questionText: [question?.question || '', Validators.required],
      type: [question?.type || QuestionType.SingleTextbox, Validators.required],
      isRequired: [question?.isRequired || false],
      // Link to an AnswerCategory
      answerCategoryId: [question?.answerCategory?.id || null],
      // Controls for specific question types
      starRatingScale: [5, [Validators.min(2), Validators.max(10)]],
      useScaledOptions: [false],
      matrixOptions: this.formBuilder.array([]), // For MatrixRatingScale custom options
      sliderLeftLabel: [0],
      sliderCenterLabel: [''],
      sliderRightLabel: [100]
    });

    // ========== CORRECTED LOGIC ==========
    // Set up the form's dynamic parts based on the initial type
    const initialType = formGroup.get('type')?.value;
    if (initialType) {
      this.onQuestionTypeChange(formGroup, initialType);
    }

    // Subscribe to future changes of the 'type' dropdown
    formGroup.get('type')?.valueChanges.subscribe(newType => {
      if (newType !== null) {
        this.onQuestionTypeChange(formGroup, newType);
      }
    });
    // ===================================

    return formGroup;
  }

  onQuestionTypeChange(questionControl: AbstractControl, newType: QuestionType): void {
    console.log("Test data::: "+newType)
    // Get controls for optional sections
    const answerCategoryId = questionControl.get('answerCategoryId');
    const matrixOptions = questionControl.get('matrixOptions') as FormArray;

    // Reset all optional controls to a clean state to avoid carrying over old values
    answerCategoryId?.reset(null, { emitEvent: false });
    matrixOptions.clear();

    // Configure the form specifically for the NEW type
    if (newType === QuestionType.MatrixRatingScale) {
      // Add 3 default option rows for a new Matrix question
      for (let i = 0; i < 3; i++) {
        matrixOptions.push(this.formBuilder.control('', Validators.required));
      }
    }
    // Note: No special setup is needed for MultipleChoice/Checkbox, as the template
    // will simply show the answerCategoryId dropdown.
  }

  addMatrixOption(questionControl: AbstractControl): void {
    this.getMatrixOptions(questionControl).push(this.formBuilder.control('', Validators.required));
  }

  removeMatrixOption(questionControl: AbstractControl, index: number): void {
    this.getMatrixOptions(questionControl).removeAt(index);
  }

  addQuestionRow(question?: HumanResourceEngagementQuestionInterface): void {
    const questionGroup = this.createQuestionFormGroup(question);
    this.questionsFormArray.push(questionGroup);
    this.updateDataSource();
  }

  removeQuestionRow(index: number): void {
    const questionGroup = this.questionsFormArray.at(index);
    const questionId = questionGroup.get('id')?.value;

    if (questionId) {
      this.questionService.delete(questionId).subscribe({
        next: () => {
          this.questionsFormArray.removeAt(index);
          this.updateDataSource();
          this.toastr.success('Question deleted successfully.');
        },
        error: () => this.toastr.error('Failed to delete question.'),
      });
    } else {
      this.questionsFormArray.removeAt(index);
      this.updateDataSource();
    }
  }

  saveAllChanges(): void {
    if (this.questionsFormArray.invalid) {
      this.toastr.error('Some questions have invalid data. Please correct the errors before saving.');
      this.questionsFormArray.markAllAsTouched();
      return;
    }
    const dirtyControls = this.questionsFormArray.controls.filter(control => control.dirty);
    if (dirtyControls.length === 0) {
      this.toastr.info('No changes to save.');
      return;
    }
    this.executeSave(dirtyControls as FormGroup[]);
  }

  private executeSave(controlsToSave: FormGroup[]): void {
    const payload = controlsToSave.map(control => {
      const formValue = control.value;
      return {
        id: formValue.id,
        question: formValue.questionText, // Ensure key matches backend DTO
        type: formValue.type,
        isRequired: formValue.isRequired,
        sectionId: this.section.id,
        answerCategoryId: formValue.answerCategoryId,
        // Include other conditional fields in payload
        starRatingScale: formValue.starRatingScale,
        useScaledOptions: formValue.useScaledOptions,
        matrixOptions: formValue.matrixOptions.map((text: string) => ({ optionText: text })),
        sliderLeftLabel: formValue.sliderLeftLabel,
        sliderCenterLabel: formValue.sliderCenterLabel,
        sliderRightLabel: formValue.sliderRightLabel,
      };
    });

    this.questionService.batchSaveOrUpdate(payload).subscribe({
      next: (savedQuestions) => {
        savedQuestions.forEach(savedQuestion => {
          let controlToUpdate: AbstractControl | undefined;
          if (savedQuestion.id) {
            const originalControl = controlsToSave.find(c => c.value.id === savedQuestion.id);
            if(originalControl) {
              controlToUpdate = originalControl;
            } else {
              controlToUpdate = controlsToSave.find(c => c.value.id === null && c.value.questionText === savedQuestion.question);
            }
          }

          if (controlToUpdate) {
            controlToUpdate.patchValue(savedQuestion, { emitEvent: false });
            controlToUpdate.markAsPristine();
          }
        });
        this.toastr.success(`${savedQuestions.length} question(s) saved successfully.`);
      },
      error: (err) => this.toastr.error('An error occurred while saving questions.')
    });
  }

  private updateDataSource(): void {
    this.dataSource.data = this.questionsFormArray.controls;
  }

  isAllSelected() {
    return this.selection.selected.length === this.dataSource.data.length;
  }

  masterToggle() {
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  }

  deleteSelected(): void {
    if (this.selection.isEmpty()) return;
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: "Confirm Deletion",
        message: `Are you sure you want to delete ${this.selection.selected.length} selected question(s)?`,
        confirmButtonText: "Delete"
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.performBatchDelete();
    });
  }

  private performBatchDelete(): void {
    const idsToDelete = this.selection.selected
      .map(control => control.get('id')?.value)
      .filter(id => id != null);

    const newControls = this.selection.selected.filter(c => c.get('id')?.value == null);

    newControls.forEach(control => {
      const index = this.questionsFormArray.controls.indexOf(control);
      if(index > -1) this.questionsFormArray.removeAt(index);
    });

    if (idsToDelete.length > 0) {
      this.questionService.batchDeleteQuestions(idsToDelete).subscribe({
        next: () => {
          idsToDelete.forEach(id => {
            const index = this.questionsFormArray.controls.findIndex(c => c.get('id')?.value === id);
            if (index > -1) this.questionsFormArray.removeAt(index);
          });
          this.toastr.success('Selected questions deleted.');
          this.finalizeDelete();
        },
        error: () => this.toastr.error('Failed to delete selected questions.')
      });
    } else {
      this.finalizeDelete();
    }
  }

  private finalizeDelete(): void {
    this.selection.clear();
    this.updateDataSource();
  }
}
