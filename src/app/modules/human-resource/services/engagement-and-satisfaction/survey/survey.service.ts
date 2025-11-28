import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../../utilities";
import {
  HumanResourceEngagementSurveyInterface
} from "../../../engagement-and-satisfaction/interfaces";

@Injectable({
  providedIn: 'root'
})
export class SurveyService extends BaseCrudService<HumanResourceEngagementSurveyInterface,{},{}>{
  protected override endpoint = '/v1/hr/engagement-and-satisfaction';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-surveys-pageable',
    create: 'create-survey',
    update: 'update-survey',
    findById: 'get-survey-by-id',
    findAll: 'all-survey',
    delete: 'delete-survey',
    softDelete: 'soft-delete-survey',
    activate: 'activate-survey', // Custom action for activating/deactivating
  };
}
