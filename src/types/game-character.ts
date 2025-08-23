import { Character } from "./api-response";

export interface CardItem {
    character: Character;
    uniqueId: string;
    matched: boolean;
}
