import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { retry, catchError, retryWhen, take, delay, concatMap, shareReplay, map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { PersonalInfo, BusinessInfo } from '@app/home/models/profile.model';
import { ICategory, IBrand } from '../models/cartegory.model';
import { IProduct } from '../models/products.model';
import { ISpecification } from '../models/specification.model';
import { IProvider } from '../models/provider.model';
import { ISearchCriteria } from '../models/searchResponse.model';
import { IProductResourceRequest, ILinkActivityInfoResponse } from '../models/productResource.model';

@Injectable({
    providedIn: 'root',
})
export class ProductResourcesService {
    constructor(private http: HttpClient) { }
    categoryServiceRoute = '/Categories';
    brandServiceRoute = '/Brands';
    productServiceRoute = '/Products';
    specificationServiceRoute = '/Specifications';
    providerServiceRoute = '/Providers';
    linkActivitesServiceRoute = '/LinkActivities';
    httpOptions = {
        headers: new HttpHeaders({
            'Content-Type': 'application/json',
        }),
    };

    getBrands$(): Observable<IBrand[]> {
        return this.http.get<IBrand[]>(environment.serverUrl + this.brandServiceRoute, this.httpOptions).pipe(
            map((body: any) => body.result),
            catchError(() => of('Error, could not load brands from api'))
        );
    }

    getCategories$(): Observable<ICategory[]> {
        return this.http.get<ICategory[]>(environment.serverUrl + this.categoryServiceRoute, this.httpOptions).pipe(
            map((body: any) => body.result),
            catchError(() => of('Error, could not load categories from api'))
        );
    }

    getProduct$(context: ISearchCriteria): Observable<any> {
        return this.http
            .post<IProduct[]>(environment.serverUrl + this.productServiceRoute, context, this.httpOptions).pipe(
                map((body: any) => body.result),
                catchError(() => of('Error, could not load Product from api'))
            );
    }
    getSpecification$(context: ISearchCriteria): Observable<any> {
        return this.http
            .post<ISpecification[]>(environment.serverUrl + this.specificationServiceRoute, context, this.httpOptions)
            .pipe(
                map((body: any) => body.result),
                catchError(() => of('Error, could not load Specification from api')));
    }
    getProvider$(): Observable<any> {
        return this.http
            .get<IProvider[]>(environment.serverUrl + this.providerServiceRoute, this.httpOptions)
            .pipe(
                map((body: any) => body.result),
                catchError(() => of('Error, could not load Provider to api')));
    }

    postUrls$(context: IProductResourceRequest): Observable<any> {
        return this.http
            .post<ISpecification[]>(environment.serverUrl + this.specificationServiceRoute, context, this.httpOptions)
            .pipe(
                catchError(() => of('Error, could not load Specification from api')));
    }

    getLinkActivity$(specificationId: string) {
        return this.http.get<ILinkActivityInfoResponse[]>(environment.serverUrl + this.linkActivitesServiceRoute + "/" + specificationId, this.httpOptions).pipe(
            map((body: any) => body.result),
            catchError(() => of('Error, could not load categories from api'))
        );
    }
}
