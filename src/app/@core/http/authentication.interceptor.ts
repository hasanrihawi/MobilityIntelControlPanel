// import { Injectable } from '@angular/core';
// import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';
// import { Observable } from 'rxjs';

// import { environment } from '@env/environment';

// /**
//  * Prefixes all requests not starting with `http[s]` with `environment.serverUrl`.
//  */
// @Injectable()
// export class AuthenticationInterceptorService implements HttpInterceptor {
//   // Variable to hold Auth0 client
//   private auth0Client: Auth0Client;
//   // Variable to hold local userToken
//   private userToken = this.storage.getItemAsString( 'userToken' );

//   public constructor(
//     private authService: AuthService,
//     private storage: StorageAdapterService
//   ) { }

//   public intercept ( req: HttpRequest<any>, next: HttpHandler ): Observable<HttpEvent<any>> {
//     // Get Auth0 scaffolded
//     this.getAuth0Token();
//     // If userToken exists, clone the http request and add the userToken as the Bearer token
//     // Otherwise grab the token from Auth0
//     if ( this.userToken ) {
//       const tokenReq: HttpRequest<any> = req.clone( {
//         setHeaders: {
//           Authorization: `Bearer ${ this.userToken }`
//         }
//       } );
//       return next.handle( tokenReq );
//     }
//     // catch any errors. Ensure user is logged out if necessary and have them log in
//     return next.handle( req ).do( ( event: HttpEvent<any> ) => { } )
//       .catch( ( err: any ) => {
//         console.log( err );
//         if ( err instanceof HttpErrorResponse && err.status === 401 ) {
//           this.logout();
//           this.login();
//           return Observable.of();
//         }
//       } );
//   }

//   /**
//    * Logs the user out of the applicaion, as well as on Auth0
//    */
//   private logout () {
//     this.auth0Client.logout( {
//       client_id: this.authService.config.client_id,
//       returnTo: window.location.origin
//     } );
//   }

//   /**
//    * Logs in the user by redirecting to Auth0 for authentication
//    */
//   async login () {
//     this.auth0Client = await this.authService.getAuth0Client();
//     await this.auth0Client.loginWithRedirect( { redirect_uri: 'string' } );
//   }
//   /**
//    * Gets the Auth0Client
//    * Pulls the token from the Auth0 client
//    * Calls function to set the token in local storage
//    * Calls function to pull local storage token and sets it in userToken
//    */
//   async getAuth0Token () {
//     this.auth0Client = await this.authService.getAuth0Client();
//     const token = await this.auth0Client.getTokenSilently();
//     await this.storeToken( token );
//     await this.getToken();
//   }
//   /**
//    * Sets the token in local storage
//    */
//   async storeToken ( token: string ) {
//     await this.storage.setItem( 'userToken', token );
//   }
//   /**
//    * pulls local storage token and sets it in userToken
//    */
//   async getToken () {
//     this.userToken = await this.storage.getItemAsString( 'userToken' );
//   }

// }
