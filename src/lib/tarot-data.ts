export interface TarotCardData {
    id: number;
    name: string;
    suit?: 'Major' | 'Wands' | 'Cups' | 'Swords' | 'Pentacles';
    number?: number; // 0-21 for Major, 1-14 for Minor
}

export const TAROT_DECK: TarotCardData[] = [
    // Major Arcana
    { id: 1, name: "The Fool", suit: "Major", number: 0 },
    { id: 2, name: "The Magician", suit: "Major", number: 1 },
    { id: 3, name: "The High Priestess", suit: "Major", number: 2 },
    { id: 4, name: "The Empress", suit: "Major", number: 3 },
    { id: 5, name: "The Emperor", suit: "Major", number: 4 },
    { id: 6, name: "The Hierophant", suit: "Major", number: 5 },
    { id: 7, name: "The Lovers", suit: "Major", number: 6 },
    { id: 8, name: "The Chariot", suit: "Major", number: 7 },
    { id: 9, name: "Strength", suit: "Major", number: 8 },
    { id: 10, name: "The Hermit", suit: "Major", number: 9 },
    { id: 11, name: "Wheel of Fortune", suit: "Major", number: 10 },
    { id: 12, name: "Justice", suit: "Major", number: 11 },
    { id: 13, name: "The Hanged Man", suit: "Major", number: 12 },
    { id: 14, name: "Death", suit: "Major", number: 13 },
    { id: 15, name: "Temperance", suit: "Major", number: 14 },
    { id: 16, name: "The Devil", suit: "Major", number: 15 },
    { id: 17, name: "The Tower", suit: "Major", number: 16 },
    { id: 18, name: "The Star", suit: "Major", number: 17 },
    { id: 19, name: "The Moon", suit: "Major", number: 18 },
    { id: 20, name: "The Sun", suit: "Major", number: 19 },
    { id: 21, name: "Judgement", suit: "Major", number: 20 },
    { id: 22, name: "The World", suit: "Major", number: 21 },
    // Wands
    { id: 23, name: "Ace of Wands", suit: "Wands", number: 1 },
    { id: 24, name: "Two of Wands", suit: "Wands", number: 2 },
    { id: 25, name: "Three of Wands", suit: "Wands", number: 3 },
    { id: 26, name: "Four of Wands", suit: "Wands", number: 4 },
    { id: 27, name: "Five of Wands", suit: "Wands", number: 5 },
    { id: 28, name: "Six of Wands", suit: "Wands", number: 6 },
    { id: 29, name: "Seven of Wands", suit: "Wands", number: 7 },
    { id: 30, name: "Eight of Wands", suit: "Wands", number: 8 },
    { id: 31, name: "Nine of Wands", suit: "Wands", number: 9 },
    { id: 32, name: "Ten of Wands", suit: "Wands", number: 10 },
    { id: 33, name: "Page of Wands", suit: "Wands", number: 11 },
    { id: 34, name: "Knight of Wands", suit: "Wands", number: 12 },
    { id: 35, name: "Queen of Wands", suit: "Wands", number: 13 },
    { id: 36, name: "King of Wands", suit: "Wands", number: 14 },
    // Cups
    { id: 37, name: "Ace of Cups", suit: "Cups", number: 1 },
    { id: 38, name: "Two of Cups", suit: "Cups", number: 2 },
    { id: 39, name: "Three of Cups", suit: "Cups", number: 3 },
    { id: 40, name: "Four of Cups", suit: "Cups", number: 4 },
    { id: 41, name: "Five of Cups", suit: "Cups", number: 5 },
    { id: 42, name: "Six of Cups", suit: "Cups", number: 6 },
    { id: 43, name: "Seven of Cups", suit: "Cups", number: 7 },
    { id: 44, name: "Eight of Cups", suit: "Cups", number: 8 },
    { id: 45, name: "Nine of Cups", suit: "Cups", number: 9 },
    { id: 46, name: "Ten of Cups", suit: "Cups", number: 10 },
    { id: 47, name: "Page of Cups", suit: "Cups", number: 11 },
    { id: 48, name: "Knight of Cups", suit: "Cups", number: 12 },
    { id: 49, name: "Queen of Cups", suit: "Cups", number: 13 },
    { id: 50, name: "King of Cups", suit: "Cups", number: 14 },
    // Swords
    { id: 51, name: "Ace of Swords", suit: "Swords", number: 1 },
    { id: 52, name: "Two of Swords", suit: "Swords", number: 2 },
    { id: 53, name: "Three of Swords", suit: "Swords", number: 3 },
    { id: 54, name: "Four of Swords", suit: "Swords", number: 4 },
    { id: 55, name: "Five of Swords", suit: "Swords", number: 5 },
    { id: 56, name: "Six of Swords", suit: "Swords", number: 6 },
    { id: 57, name: "Seven of Swords", suit: "Swords", number: 7 },
    { id: 58, name: "Eight of Swords", suit: "Swords", number: 8 },
    { id: 59, name: "Nine of Swords", suit: "Swords", number: 9 },
    { id: 60, name: "Ten of Swords", suit: "Swords", number: 10 },
    { id: 61, name: "Page of Swords", suit: "Swords", number: 11 },
    { id: 62, name: "Knight of Swords", suit: "Swords", number: 12 },
    { id: 63, name: "Queen of Swords", suit: "Swords", number: 13 },
    { id: 64, name: "King of Swords", suit: "Swords", number: 14 },
    // Pentacles
    { id: 65, name: "Ace of Pentacles", suit: "Pentacles", number: 1 },
    { id: 66, name: "Two of Pentacles", suit: "Pentacles", number: 2 },
    { id: 67, name: "Three of Pentacles", suit: "Pentacles", number: 3 },
    { id: 68, name: "Four of Pentacles", suit: "Pentacles", number: 4 },
    { id: 69, name: "Five of Pentacles", suit: "Pentacles", number: 5 },
    { id: 70, name: "Six of Pentacles", suit: "Pentacles", number: 6 },
    { id: 71, name: "Seven of Pentacles", suit: "Pentacles", number: 7 },
    { id: 72, name: "Eight of Pentacles", suit: "Pentacles", number: 8 },
    { id: 73, name: "Nine of Pentacles", suit: "Pentacles", number: 9 },
    { id: 74, name: "Ten of Pentacles", suit: "Pentacles", number: 10 },
    { id: 75, name: "Page of Pentacles", suit: "Pentacles", number: 11 },
    { id: 76, name: "Knight of Pentacles", suit: "Pentacles", number: 12 },
    { id: 77, name: "Queen of Pentacles", suit: "Pentacles", number: 13 },
    { id: 78, name: "King of Pentacles", suit: "Pentacles", number: 14 },
];

export function getCardById(id: number): TarotCardData | undefined {
    return TAROT_DECK.find(card => card.id === id);
}

export function drawCards(count: number): { card: TarotCardData; isReversed: boolean }[] {
    // Simple random draw without replacement logic for simplicity in this context,
    // but to be safe we should shuffle indexes.
    const indices = Array.from({ length: 78 }, (_, i) => i + 1);
    const shuffled = indices.sort(() => Math.random() - 0.5);
    const selectedIds = shuffled.slice(0, count);

    return selectedIds.map(id => ({
        card: getCardById(id)!,
        isReversed: Math.random() < 0.3 // 30% chance of reversal
    }));
}
