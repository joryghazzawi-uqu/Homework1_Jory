// Interface for card properties
export interface Card {
    wasAnsweredIncorrectly(): boolean;
    getName(): string;
}

// Implementation of the Card interface
export class FlashCard implements Card {
    private isIncorrect: boolean; 
    private name: string;

    constructor(isIncorrect: boolean, name: string) {
        this.isIncorrect = isIncorrect;
        this.name = name;
    }

    public wasAnsweredIncorrectly(): boolean { return this.isIncorrect; }
    public getName(): string { return this.name; }
}