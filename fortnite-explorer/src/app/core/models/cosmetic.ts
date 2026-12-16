export interface Cosmetic {
    id: string;
    name: string;
    description: string;
    typeKey: string;
    typeLabel: string;
    rarityKey: string;
    rarityLabel: string;
    imageUrl: string;
    thumbnailUrl: string;
    setText?: string;
    seriesName?: string;
    introducedText?: string;
    addedDate?: string;
}