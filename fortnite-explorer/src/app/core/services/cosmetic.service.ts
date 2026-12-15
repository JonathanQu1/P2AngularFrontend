import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map, Observable, shareReplay } from "rxjs";

import { ApiCosmetic, CosmeticResponse } from "../models/cosmetic-api";
import { toCosmetic } from "./cosmetic.mapper";
import { Cosmetic } from "../models/cosmetic";

const BASE_URL = 'https://fortnite-api.com/v2/cosmetics/br';

@Injectable({ providedIn: 'root'})
export class CosmeticService {
    private http = inject(HttpClient);
    private allCosmetics$?: Observable<Cosmetic[]>;

    getById(id: string): Observable<Cosmetic> {
        return this.http
            .get<CosmeticResponse<ApiCosmetic>>(`${BASE_URL}/${id}`)
            .pipe(map((response) => toCosmetic(response.data)));
    }

    getAll(): Observable<Cosmetic[]> {
        if(!this.allCosmetics$){
            this.allCosmetics$ = this.http
                .get<CosmeticResponse<ApiCosmetic[]>>(BASE_URL)
                .pipe(
                    map((response) => response.data.map(toCosmetic)),
                    shareReplay(1),
                );
            
        }

        return this.allCosmetics$;
    }

    getByType(typeKey: string): Observable<Cosmetic[]> {
        return this.getAll().pipe(
            map((cosmetics) => cosmetics.filter((cosmetic) => cosmetic.typeKey === typeKey))
        );
    }
}
