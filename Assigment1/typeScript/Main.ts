import { FlashCard } from "./Card";
import { newRecentMistakesFirstSorter } from "./newRecentMistakesFirstSorter";

// Test block to verify sorting results
function main() {
    const cardList = [
        new FlashCard(false, "Correct 1"),
        new FlashCard(true,  "Mistake 1"),
        new FlashCard(false, "Correct 2"),
        new FlashCard(true,  "Mistake 2")
    ];

    console.log("Sorted Output:");
    const result = newRecentMistakesFirstSorter.organize(cardList);
    result.forEach(c => console.log(c.getName()));
}

main();