import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../../utilities";
import {
  HumanResourceEngagementQuestionInterface,
  HumanResourceEngagementSectionInterface
} from "../../../engagement-and-satisfaction/interfaces";
import {Observable} from "rxjs";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class SurveySectionService extends BaseCrudService<HumanResourceEngagementSectionInterface,{},{}>{
  protected override endpoint = '/v1/hr/engagement-and-satisfaction';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-engagement-section-pageable',
    create: 'create-engagement-section',
    update: 'update-engagement-section',
    findById: 'get-engagement-section-by-id',
    findAll: 'all-engagement-section',
    delete: 'delete-engagement-section',
    softDelete: 'soft-delete-engagement-section',
    activate: 'activate-engagement-section', // Custom action for activating/deactivating
  };

}
