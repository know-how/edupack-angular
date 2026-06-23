import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from "../../../../../utilities";
import {
  HumanResourceEngagementQuestionInterface,
  HumanResourceEngagementSectionInterface
} from "../../../engagement-and-satisfaction/interfaces";
import { Observable, map } from "rxjs";
import { catchError } from "rxjs/operators";
import { HttpParams } from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class SurveySectionService extends BaseCrudService<HumanResourceEngagementSectionInterface, {}, {}> {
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

  override getPage(page: number, size: number, searchQuery: string, sort: string[]): Observable<any> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString());
    if (searchQuery) params = params.set('searchQuery', searchQuery);
    params = params.append('sort', sort.length === 2 ? `${sort[0]},${sort[1]}` : 'id,asc');

    return this.http.get(this.getUrl(this.actions.getPage), { params, responseType: 'text' }).pipe(
      map(response => {
        try {
          if (!response || response.trim() === '') {
            return { content: [], totalElements: 0, totalPages: 0, number: page, size: size };
          }
          // Attempt standard parse first (unlikely to work for circular, but good for normal)
          try {
            return JSON.parse(response);
          } catch (e) {
            // If standard parse fails, try to sanitize the circular "section" reference
            const sanitized = this.sanitizeCircularJson(response);
            try {
              return JSON.parse(sanitized);
            } catch (sanitizedError) {
              // If even sanitization fails (e.g. truncation happened outside the circular part), return empty
              console.warn("SurveySectionService: Sanitized JSON parse also failed. Returning empty.", sanitizedError);
              return { content: [], totalElements: 0, totalPages: 0, number: page, size: size };
            }
          }
        } catch (e) {
          console.error("SurveySectionService: Critical error in parsing.", e);
          return { content: [], totalElements: 0, totalPages: 0, number: page, size: size };
        }
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Helper to remove recursive "section": { ... } structures from the JSON string.
   * This is a client-side fix for a backend Circular Dependency issue.
   */
  private sanitizeCircularJson(json: string): string {
    let result = '';
    let i = 0;
    const len = json.length;
    let inString = false;
    let skipMode = false;
    let skipDepth = 0;
    const targetKey = '"section":';

    while (i < len) {
      if (skipMode) {
        // We are currently skipping a recursive object value
        const char = json[i];
        if (!inString) {
          if (char === '{') skipDepth++;
          if (char === '}') skipDepth--;
        }
        if (char === '"' && json[i - 1] !== '\\') {
          inString = !inString;
        }

        i++;

        // If we balanced out back to 0, stop skipping
        if (skipDepth === 0 && !inString) {
          skipMode = false;
        }
        continue;
      }

      // Normal copying mode
      const char = json[i];

      // Toggle string mode
      if (char === '"' && (i === 0 || json[i - 1] !== '\\')) {
        inString = !inString;
      }

      // Check for our target key, but ONLY if we are not inside a string value
      if (!inString && json.startsWith(targetKey, i)) {
        // Found the key. Now PEEK ahead to see if the value is an object '{'
        // If the value is NOT '{' (e.g. it is 'null'), we MUST NOT replace it, otherwise we get "section":nullnull
        let peekIndex = i + targetKey.length;
        while (peekIndex < len && json[peekIndex] <= ' ') peekIndex++; // skip whitespace

        if (peekIndex < len && json[peekIndex] === '{') {
          // It IS an object, so we replace it with null and skip the object content
          result += targetKey + 'null';
          skipMode = true;
          skipDepth = 1;
          i = peekIndex + 1; // Advance main index to after the opening '{'
          continue;
        }
        // If it's not an object (e.g. it's already null), do nothing special.
        // Just let the loop continue copying the characters of the key.
      }

      result += char;
      i++;
    }
    return result;
  }

}
