import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Evt } from 'src/Models/Evt';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor(private http: HttpClient) {}

  GetAllEvents():Observable<Evt[]>{
    return this.http.get<Evt[]>('http://localhost:3000/Events')
  }
}
