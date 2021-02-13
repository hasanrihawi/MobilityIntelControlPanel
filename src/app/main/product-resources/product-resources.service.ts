import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { retry, catchError, retryWhen, take, delay, concatMap, shareReplay, map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ICategory, IBrand } from '../models/cartegory.model';
import {
  DeleteProductRequest,
  IProduct,
  IProductDetails,
  IProductForAdd,
  IProductResponce,
  RenameProductRequest,
} from '../models/products.model';
import { ISpecification, ISpecificationRequest } from '../models/specification.model';
import { IProvider } from '../models/provider.model';
import { ISearchCriteria } from '../models/searchResponse.model';
import { IProductResourceRequest, ILinkActivityInfoResponse, ILinkActivityInfo } from '../models/productResource.model';
import { IEdition } from '../models/editions.model';
import { ILinkInfoResponse } from '../models/productResourceInfo.model';
import { IAttribute, IAttributeForAdd, IAttributeValueItem } from '../models/attribute.model';
import { ILinksStatus } from '../models/linksStatus.model';

@Injectable({
  providedIn: 'root',
})
export class ProductResourcesService {
  constructor(private http: HttpClient) {}
  categoryServiceRoute = '/Categories';
  brandServiceRoute = '/Brands';
  attributeServiceRoute = '/Attributes';
  productServiceRoute = '/Products';
  specificationServiceRoute = '/Specifications';
  editionsServiceRoute = '/Editions';
  providerServiceRoute = '/Providers';
  linksRoute = '/Links';
  linkActivitesServiceRoute = '/LinkActivities';
  ManuallyReportedResourcesServiceRoute = '/LinkActivities/ReportedLinks';
  reportedLinkActivityRoute = '/ReportedLinkActivities';
  users = '/Users';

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
  getMobilityIntelUsers(): Observable<string[]> {
    return this.http.get<string[]>(environment.serverUrl + this.users + '/MobilityUsers', this.httpOptions).pipe(
      map((body: any) => body),
      catchError(() => of('Error, could not load Product from api'))
    );
  }
  getCategories$(): Observable<ICategory[]> {
    var context: ISearchCriteria = {
      isEditionAttribute: false,
    };
    return this.http
      .post<ICategory[]>(environment.serverUrl + this.categoryServiceRoute, context, this.httpOptions)
      .pipe(
        map((body: any) => body.result),
        catchError(() => of('Error, could not load categories from api'))
      );
  }

  getAttributes$(): Observable<IAttribute[]> {
    return this.http.get<IAttribute[]>(environment.serverUrl + this.attributeServiceRoute, this.httpOptions).pipe(
      map((body: any) => body.result),
      catchError(() => of('Error, could not load brands from api'))
    );
  }

  getAttributeById$(attributeId: string) {
    return this.http
      .get<IAttribute>(
        environment.serverUrl + this.attributeServiceRoute + '/' + attributeId + '/AttributeName',
        this.httpOptions
      )
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Attribute from api'))
      );
  }

  addNewAttributeValue$(attributeId: string, attributeForAdd: IAttributeForAdd): Observable<IAttributeValueItem> {
    return this.http
      .post<IAttributeValueItem>(
        environment.serverUrl + this.attributeServiceRoute + '/' + attributeId + '/Values',
        attributeForAdd,
        this.httpOptions
      )
      .pipe(map((body: any) => body));
  }

  getAttributeValues$(attributeId: string) {
    return this.http
      .get<IAttributeValueItem[]>(
        environment.serverUrl + this.attributeServiceRoute + '/' + attributeId + '/Values',
        this.httpOptions
      )
      .pipe(
        map((body: any) => body.result),
        catchError(() => of('Error, could not load Product from api'))
      );
  }

  deleteAttributeValue(attValueId: string): Observable<any> {
    return this.http
      .delete(environment.serverUrl + this.attributeServiceRoute + '/values' + '/' + attValueId, this.httpOptions)
      .pipe(map((body: any) => body));
  }

  getCategoriesByName$(category: string): Observable<ICategory> {
    var context: ISearchCriteria = {
      categoryNames: [category],
      isEditionAttribute: false,
    };
    return this.http.post<ICategory>(environment.serverUrl + this.categoryServiceRoute, context, this.httpOptions).pipe(
      map((body: any) => body.result[0]),
      catchError(() => of('Error, could not load categories from api'))
    );
  }

  getProduct$(context: ISearchCriteria): Observable<IProductResponce> {
    return this.http
      .post<IProductResponce>(environment.serverUrl + this.productServiceRoute, context, this.httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Product from api'))
      );
  }

  getProductWithHealth$(context: ISearchCriteria): Observable<IProductResponce> {
    return this.http
      .post<IProductResponce>(
        environment.serverUrl + this.productServiceRoute + '/FindProductsIncludingHealth',
        context,
        this.httpOptions
      )
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Product from api'))
      );
  }

  getProductById$(productId: string) {
    return this.http
      .get<IProduct>(environment.serverUrl + this.productServiceRoute + '/' + productId, this.httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Product from api'))
      );
  }

  getSpecification$(context: ISearchCriteria): Observable<any> {
    return this.http
      .post<ISpecification[]>(environment.serverUrl + this.specificationServiceRoute, context, this.httpOptions)
      .pipe(
        map((body: any) => body.result),
        catchError(() => of('Error, could not load Specification from api'))
      );
  }

  getProductDetails$(referenceId: string): Observable<any> {
    return this.http
      .get<IProductDetails>(
        environment.serverUrl + this.productServiceRoute + '/' + referenceId + '/details',
        this.httpOptions
      )
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Specification from api'))
      );
  }

  getSpecificationWhichMissingLinks$(context: ISearchCriteria): Observable<any> {
    return this.http
      .post<ISpecification[]>(
        environment.serverUrl + this.specificationServiceRoute + '/SpecsWhichMissingLinks',
        context,
        this.httpOptions
      )
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Specification from api'))
      );
  }

  getEditionById$(referenceId: string): Observable<IEdition> {
    return this.http
      .get<IEdition>(environment.serverUrl + this.editionsServiceRoute + '/' + referenceId, this.httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not search from api'))
      );
  }

  getSpecificationById$(id: string): Observable<ISpecification> {
    return this.http
      .get<ISpecification>(environment.serverUrl + this.specificationServiceRoute + '/' + id, this.httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Specification from api'))
      );
  }
  getProvider$(): Observable<any> {
    var context: ISearchCriteria = {};
    return this.http
      .post<IProvider[]>(environment.serverUrl + this.providerServiceRoute, context, this.httpOptions)
      .pipe(
        map((body: any) => body.result),
        catchError(() => of('Error, could not load Provider to api'))
      );
  }

  postUrls$(context: IProductResourceRequest): Observable<ILinkActivityInfo[]> {
    return this.http.put<ILinkActivityInfo[]>(environment.serverUrl + this.linksRoute, context, this.httpOptions);
  }

  getLinkActivity$(specificationId: string) {
    var context: ISearchCriteria = {
      specificationReferenceId: specificationId,
    };
    return this.http
      .post<ILinkActivityInfoResponse>(
        environment.serverUrl + this.linkActivitesServiceRoute,
        context,
        this.httpOptions
      )
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load categories from api'))
      );
  }

  getLinksActivity$(context: ISearchCriteria) {
    return this.http
      .post<ILinkActivityInfoResponse>(
        environment.serverUrl + this.linkActivitesServiceRoute,
        context,
        this.httpOptions
      )
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load categories from api'))
      );
  }

  getLinksStatus$(context: ISearchCriteria) {
    return this.http
      .put<ILinksStatus[]>(environment.serverUrl + this.linksRoute + '/status', context, this.httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not getLinksStatus from api'))
      );
  }

  getManuallyReportedLinks$(context: ISearchCriteria) {
    return this.http
      .post<ILinkInfoResponse>(
        environment.serverUrl + this.ManuallyReportedResourcesServiceRoute,
        context,
        this.httpOptions
      )
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load categories from api'))
      );
  }

  getLinks$(context: ISearchCriteria) {
    return this.http
      .post<ILinkInfoResponse>(environment.serverUrl + this.linksRoute, context, this.httpOptions)
      .pipe(map((body: ILinkInfoResponse) => body));
  }

  addSpecification(specificationRequest: ISpecificationRequest): Observable<ISpecification> {
    return this.http
      .put<ISpecification>(
        environment.serverUrl + this.specificationServiceRoute,
        specificationRequest,
        this.httpOptions
      )
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Product from api'))
      );
  }

  deleteSpecification(specId: string): Observable<any> {
    return this.http
      .delete(environment.serverUrl + this.specificationServiceRoute + '/' + specId, this.httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Product from api'))
      );
  }
  deleteLink(linkId: string): Observable<any> {
    return this.http
      .delete(environment.serverUrl + this.linksRoute + '/' + linkId, this.httpOptions)
      .pipe(map((body: any) => body));
  }

  addProduct(productForAdd: IProductForAdd): Observable<IProduct> {
    return this.http
      .put<IProduct>(environment.serverUrl + this.productServiceRoute, productForAdd, this.httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Product from api'))
      );
  }

  sendLinkReport(referenceId: string) {
    return this.http
      .post<IProduct>(environment.serverUrl + this.linksRoute + '/' + referenceId + '/Report', {}, this.httpOptions)
      .pipe(
        map((body: any) => body),
        catchError(() => of('Error, could not load Product from api'))
      );
  }

  deleteProduct(deleteProductRequest: DeleteProductRequest) {
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: {
        name: deleteProductRequest.name,
      },
    };
    return this.http
      .delete<IProduct>(
        environment.serverUrl + this.productServiceRoute + '/' + deleteProductRequest.referenceId,
        options
      )
      .pipe(map((body: any) => body));
  }

  renameProduct(item: RenameProductRequest) {
    return this.http
      .post<IProduct>(
        environment.serverUrl + this.productServiceRoute + '/' + item.referenceId + '/Rename',
        item,
        this.httpOptions
      )
      .pipe(map((body: any) => body));
  }

  approveLink(linkId:string){
    return this.http
    .post<IProduct>(environment.serverUrl + this.linksRoute + '/' + linkId + '/ForceRead', {}, this.httpOptions)
    .pipe(
      map((body: any) => body),
      catchError(() => of('Error, could not load Product from api'))
    );
  }
}
