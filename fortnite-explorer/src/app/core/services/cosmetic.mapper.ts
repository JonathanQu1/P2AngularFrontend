import { Cosmetic } from "../models/cosmetic";
import { ApiCosmetic } from "../models/cosmetic-api";

export function toCosmetic(apiCos: ApiCosmetic): Cosmetic {

    const PLACEHOLDER_IMAGE = 'images/placeholder.png';

    return {
        id: apiCos.id,
        name: apiCos.name,
        description: apiCos.description ?? 'No description available',
        typeKey: apiCos.type?.value ?? 'unknown',
        typeLabel: apiCos.type?.displayValue ?? 'Unknown',
        rarityKey: apiCos.rarity?.value ?? 'unknown',
        rarityLabel: apiCos.rarity?.displayValue ?? 'Unknown',
        imageUrl: 
            apiCos.images?.featured ?? 
            apiCos.images?.icon ?? 
            apiCos.images?.smallIcon ?? 
            PLACEHOLDER_IMAGE,
        thumbnailUrl: 
            apiCos.images?.smallIcon ?? 
            apiCos.images?.icon ?? 
            PLACEHOLDER_IMAGE,
        setText: apiCos.set?.text,
        seriesName: apiCos.series?.value,
        introducedText: apiCos.introduction?.text,
        addedDate: apiCos.added

    }
}