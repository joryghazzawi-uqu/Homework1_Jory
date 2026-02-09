import { Card } from "./Card";
import { CardOrganizer } from "./CardOrganizer";

// Sorter implementation that puts mistakes first
export const newRecentMistakesFirstSorter: CardOrganizer = {
    organize(cards: Card[]): Card[] {
        const mistakes: Card[] = [];
        const correct: Card[] = [];

        // Distribute cards into two lists to maintain stability
        for (const card of cards) {
            if (card.wasAnsweredIncorrectly()) mistakes.push(card);
            else correct.push(card);
        }

        // Merge lists with mistakes at the beginning
        return [...mistakes, ...correct];
    }
};
