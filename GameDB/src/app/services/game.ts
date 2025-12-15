import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

export interface Game {
  id: number;
  name: string;
  background_image: string;
  rating: number;
  released: string;
  metacritic?: number;
}

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private http = inject(HttpClient);

  constructor() { }

  getGames(search: string = '', genre: string = '', minMetacritic: number = 0, ordering: string = '-added'): Observable<any> {
    let params = `key=${environment.apiKey}&search=${search}&page_size=40`;

    if (genre) {
      params += `&genres=${genre}`;
    }

    if (minMetacritic > 0) {
      params += `&metacritic=${minMetacritic},100`;
    }

    if (ordering) {
      params += `&ordering=${ordering}`;
    }

    return this.http.get(`${environment.apiUrl}/games?${params}`);
  }

  getGameDetails(id: string): Observable<any> {
    return this.http.get(`${environment.apiUrl}/games/${id}?key=${environment.apiKey}`);
  }
}