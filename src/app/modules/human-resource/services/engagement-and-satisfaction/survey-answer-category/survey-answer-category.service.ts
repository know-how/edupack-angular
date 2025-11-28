import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../../utilities";
import {HumanResourceEngagementAnswerCategoryInterface} from "../../../engagement-and-satisfaction/interfaces";

@Injectable({
  providedIn: 'root'
})
export class SurveyAnswerCategoryService extends BaseCrudService<HumanResourceEngagementAnswerCategoryInterface, {}, {}>{
  protected override endpoint = '/v1/hr/engagement-and-satisfaction';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-answer-categories-pageable',
    create: 'create-answer-category',
    update: 'update-answer-category',
    findById: 'get-answer-category-by-id',
    findAll: 'all-answer-category',
    delete: 'delete-answer-category',
    softDelete: 'soft-delete-answer-category',
    activate: 'activate-answer-category', // Custom action for activating/deactivating
  };
}
