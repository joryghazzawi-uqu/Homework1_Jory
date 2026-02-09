import { Card } from "./Card";

// Interface for the sorting logic
export interface CardOrganizer {
    organize(cards: Card[]): Card[];
}