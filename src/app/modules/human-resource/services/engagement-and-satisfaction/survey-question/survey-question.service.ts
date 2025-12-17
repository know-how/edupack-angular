import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../../utilities";
import {HumanResourceEngagementQuestionInterface} from "../../../engagement-and-satisfaction/interfaces";
import {Observable} from "rxjs";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class SurveyQuestionService extends BaseCrudService<HumanResourceEngagementQuestionInterface,{},{}>{
  protected override endpoint = '/v1/hr/engagement-and-satisfaction';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-questions-pageable',
    create: 'create-question',
    update: 'update-question',
    findById: 'get-question-by-id',
    findAll: 'all-question',
    delete: 'delete-question',
    softDelete: 'soft-delete-question',
    activate: 'activate-question', // Custom action for activating/deactivating
  };
  constructor() {
    super();
  }

  getQuestionsBySection(sectionId: number): Observable<HumanResourceEngagementQuestionInterface[]> {
    return this.http.get<HumanResourceEngagementQuestionInterface[]>(this.getUrl(`get-section-questions`,sectionId)).pipe(
      catchError(this.handleError)
    )
  }

  batchDeleteQuestions(questionIds: number[]): Observable<void> {
    const url = this.getUrl('batch-delete'); // e.g., 'https://api.yoursite.com/questions/batch-delete'
    console.log('Sending POST to delete questions with IDs:', questionIds);

    // The body is simply the object containing the IDs.
    // This is clean, standard, and will work everywhere.
    return this.http.post<void>(url, { ids: questionIds });
  }

  /**
   * CORRECTED: Sends a POST request to save/update multiple questions.
   * Expects an array of question objects and returns the updated array from the server.
   * @param questions The array of question data to save.
   */
  batchSaveOrUpdate(questions: Partial<HumanResourceEngagementQuestionInterface>[]): Observable<HumanResourceEngagementQuestionInterface[]> {
    const url = this.getUrl('batch-save-or-update-questions');
    console.log(url);
    console.log(questions);
    // The backend should return the updated list of questions with their new IDs
    return this.http.post<HumanResourceEngagementQuestionInterface[]>(url, questions);
  }
}
