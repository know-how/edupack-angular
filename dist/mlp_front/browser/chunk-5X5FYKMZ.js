import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import {
  HttpClient,
  HttpHeaders,
  HttpParams
} from "./chunk-BJJCOLQ5.js";
import {
  catchError,
  inject,
  map,
  throwError
} from "./chunk-K6SHDSEK.js";

// src/app/utilities/services/base-crud.service.ts
var BaseCrudService = class {
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this.httpOptions = {
      headers: new HttpHeaders({
        "Content-Type": "application/json"
      })
    };
    this.actions = {
      getPage: "pageable",
      findAll: "all",
      findById: "",
      // findById will use the base endpoint + ID
      create: "create",
      update: "update",
      activate: "activate",
      softDelete: "soft-delete",
      delete: "delete"
    };
  }
  /**
   * Constructs the full API URL for a given action and optional parameters.
   * @param action The specific action endpoint (e.g., 'create-leave-type').
   * @param params Additional path parameters (e.g., an ID).
   */
  getUrl(action, ...params) {
    const pathParams = params.length > 0 ? `/${params.join("/")}` : "";
    const url = `${environment.apiUrl}${this.endpoint}/${action}${pathParams}`;
    return url.replace(/([^:])\/{2,}/g, "$1/");
  }
  // --- STANDARD CRUD METHODS ---
  /**
   * Fetches a paginated list of items.
   * @param page The page number.
   * @param size The number of items per page.
   * @param searchQuery An optional search term.
   * @param sort An array for sorting, e.g., ['name', 'asc'].
   */
  getPage(page, size, searchQuery, sort) {
    let params = new HttpParams().set("page", page.toString()).set("size", size.toString());
    if (searchQuery)
      params = params.set("searchQuery", searchQuery);
    params = params.append("sort", sort.length === 2 ? `${sort[0]},${sort[1]}` : "id,asc");
    console.log("url is::: " + this.getUrl(this.actions.getPage));
    return this.http.get(this.getUrl(this.actions.getPage), { params }).pipe(catchError(this.handleError));
  }
  /**
   * Fetches a single item by its ID.
   * @param id The ID of the item.
   */
  findById(id) {
    return this.http.get(this.getUrl(this.actions.findById, id)).pipe(catchError(this.handleError));
  }
  /**
   * Fetches all items without pagination.
   */
  findAll() {
    return this.http.get(this.getUrl(this.actions.findAll)).pipe(catchError(this.handleError));
  }
  /**
   * Creates a new item.
   * @param createCommand The data transfer object for creation.
   */
  create(createCommand) {
    return this.http.post(this.getUrl(this.actions.create), createCommand).pipe(catchError(this.handleError));
  }
  /**
   * Updates an existing item.
   * @param id The ID of the item to update.
   * @param updateCommand The data transfer object for the update.
   */
  update(id, updateCommand) {
    return this.http.put(this.getUrl(this.actions.update, id), updateCommand).pipe(catchError(this.handleError));
  }
  /**
   * Activates or deactivates an item.
   * @param id The ID of the item.
   * @param status The new status (true for activate, false for deactivate).
   */
  activateOrDeactivate(id, status) {
    return this.http.get(this.getUrl(this.actions.activate, id, status ? "true" : "false")).pipe(catchError(this.handleError));
  }
  /**
   * Performs a soft delete on an item.
   * @param id The ID of the item to delete.
   */
  softDelete(id) {
    return this.http.delete(this.getUrl(this.actions.softDelete, id)).pipe(map(() => void 0), catchError(this.handleError));
  }
  /**
   * Performs a hard delete on an item.
   * @param id The ID of the item to delete.
   */
  delete(id) {
    return this.http.delete(this.getUrl(this.actions.delete, id)).pipe(
      map(() => void 0),
      // Map to void on success
      catchError(this.handleError)
    );
  }
  // --- ERROR HANDLING ---
  /**
   * A centralized error handler.
   * @param error The HttpErrorResponse.
   */
  handleError(error) {
    let errorMessage = "An unknown error occurred!";
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.error && error.error.message) {
        errorMessage = error.error.message;
      } else {
        errorMessage = `Server returned code: ${error.status}, error message is: ${error.message}`;
      }
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
};

export {
  BaseCrudService
};
//# sourceMappingURL=chunk-5X5FYKMZ.js.map
