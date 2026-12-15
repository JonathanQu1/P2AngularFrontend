import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map, Observable } from "rxjs";

import { ApiCosmetic, CosmeticResponse } from "../models/cosmetic-api";
import { toCosmetic } from "./cosmetic.mapper";
import { Cosmetic } from "../models/cosmetic";

const BASE_URL = 'https://fortnite-api.com/v2/cosmetics/br';

@Injectable({ providedIn: 'root'})
export class CosmeticService {
    private http = inject(HttpClient);

    getById(id: string): Observable<Cosmetic> {
        return this.http
            .get<CosmeticResponse<ApiCosmetic>>(`${BASE_URL}/${id}`)
            .pipe(map((response) => toCosmetic(response.data)));
    }
}
