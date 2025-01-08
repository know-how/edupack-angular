import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { authRedirectResolver } from './auth-redirect.resolver';

describe('authRedirectResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => authRedirectResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
