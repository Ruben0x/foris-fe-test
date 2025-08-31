import { Character } from "../types/api-response";


function randomNumbers(count: number, min: number = 1, max: number = 826): string {
    const numbers: number[] = [];

    while (numbers.length < count) {
        const random = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!numbers.includes(random)) {
            numbers.push(random);
        }
    }

    return numbers.join(",");
}

export const getCharacters = async (): Promise<Character[]> => {

    const response = await fetch(`${import.meta.env.VITE_RICK_MORTY_API_URL}/character/${randomNumbers(6)}`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json();

    return data;
}