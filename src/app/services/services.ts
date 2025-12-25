import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { cart } from '../model/model.interface';

@Injectable({
  providedIn: 'root',
})
export class Services {
  public http = inject(HttpClient)

  public getAllProducts(): Observable<cart> {
    return this.http.get<cart>(
      `https://api.everrest.educata.dev/shop/products/all`)
  }

}
