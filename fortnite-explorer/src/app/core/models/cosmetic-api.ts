export interface CosmeticResponse<T> {
    status: number;
    data: T;
}

export interface ApiCosmetic {
    id: string;
    name: string;
    description?: string;
    type?: ApiType;
    rarity?: ApiRarity;
    series?: ApiSeries;
    set?: ApiSet;
    introduction?: ApiIntroduction;
    images?: {
        smallIcon?: string;
        icon?: string;
        featured?: string;
    }
    added?: string;
}

export interface ApiType {
    value: string;
    displayValue: string;
}

export interface ApiRarity {
    value: string;
    displayValue: string;
}

export interface ApiSeries {
    value: string;
}

export interface ApiSet {
    value: string;
    text: string;
}

export interface ApiIntroduction {
    text: string;
}