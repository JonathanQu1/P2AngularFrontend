import { toCosmetic } from './cosmetic.mapper'

describe('toCosmetic', () => {
    it('maps a cosmetic and falls back to icon when featured is missing', () => {
        const result = toCosmetic({
            id: '123',
            name: 'Take the L',
            type: {value: 'emote', displayValue: 'Emote'},
            rarity: {value: 'icon', displayValue: 'Icon Series'},
            images: { icon: 'icon.png' },
            set: {value: '', text: 'L Set'},
            series: { value: 'L dance'}
        });
        
        expect(result.id).toBe('123');
        expect(result.name).toBe('Take the L');
        expect(result.typeKey).toBe('emote');
        expect(result.typeLabel).toBe('Emote');
        expect(result.rarityKey).toBe('icon');
        expect(result.rarityLabel).toBe('Icon Series');
        expect(result.imageUrl).toBe('icon.png');
        expect(result.setText).toBe('L Set');
        expect(result.seriesName).toBe('L dance');
    })

    it('maps a cosmetic and uses placeholders when only id and name provided', () => {
        const result = toCosmetic({
            id:'222',
            name:'cosmetic'
        })

        expect(result.description).toBe('No description available');
        expect(result.typeKey).toBe('unknown');
        expect(result.typeLabel).toBe('Unknown');
        expect(result.rarityKey).toBe('unknown');
        expect(result.rarityLabel).toBe('Unknown');
        expect(result.imageUrl).toBe('images/placeholder.png');
        expect(result.thumbnailUrl).toBe('images/placeholder.png');
        expect(result.setText).toBeUndefined();
        expect(result.seriesName).toBeUndefined();
        expect(result.introducedText).toBeUndefined();
        expect(result.addedDate).toBeUndefined();
    })
})