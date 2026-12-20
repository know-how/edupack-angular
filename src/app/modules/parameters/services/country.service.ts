import { Injectable } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';
import { environment } from '../../../../environments/environment';

export interface Country {
    id?: number;
    name: string;
    code: string;
    dialCode?: string;
    currencyCode?: string;
    currencyName?: string;
    region?: string;
    defaultCountry?: boolean;
    active?: boolean;
}

export interface CountryCatalogEntry {
    code: string;
    name: string;
    dialCode: string;
    currencyCode: string;
    currencyName: string;
    region: string;
    flag: string;
}

@Injectable({ providedIn: 'root' })
export class CountryService extends BaseCrudService<Country, Country, Country> {
    protected override endpoint = '/v1/settings/countries';

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: '',
        findAll: 'all',
        findById: '',
        create: '',
        update: '',
        activate: 'activate-country',
        delete: 'delete-country'
    };

    catalog(): Observable<CountryCatalogEntry[]> {
        return this.http.get<CountryCatalogEntry[]>(`${environment.apiUrl}/v1/settings/countries/catalog`);
    }

    getDefaultCountry(): Observable<Country | null> {
        return this.http.get<Country>(`${environment.apiUrl}/v1/settings/countries/default`).pipe(
            catchError(() => of(null))
        );
    }

    defaultCountryCode(fallback = 'ZW'): Observable<string> {
        return this.getDefaultCountry().pipe(
            map(country => (country?.code || fallback).toUpperCase())
        );
    }

    defaultCountryName(fallback = ''): Observable<string> {
        return this.getDefaultCountry().pipe(
            map(country => country?.name || fallback)
        );
    }

    setDefaultCountry(id: number): Observable<Country> {
        return this.http.put<Country>(`${environment.apiUrl}/v1/settings/countries/${id}/default`, {});
    }
}
