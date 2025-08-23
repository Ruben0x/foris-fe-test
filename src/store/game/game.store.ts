import { create } from "zustand";
import { CardItem } from "../../types";
import { persist } from "zustand/middleware";
import { GameStatus } from "../../enum";



interface GameState {
    gameStatus: GameStatus
    setGameStatus: (gameStatus: GameStatus) => void
    characters: CardItem[] | null
    setCharacters: (characters: CardItem[]) => void
    flipped: string[];
    setFlipped: (flipped: string[]) => void;
    turns: number;
    incrementTurns: () => void;
    matches: number;
    incrementMatches: () => void;
    disabled: boolean;
    setDisabled: (disabled: boolean) => void;
    resetGame: () => void
    restartGame: () => void
}

export const useGameStore = create<GameState>()(
    persist(
        (set) => ({
            gameStatus: GameStatus.START,
            setGameStatus: (gameStatus) => set({ gameStatus }),
            characters: null,
            setCharacters: (characters) => set({ characters }),
            flipped: [],
            setFlipped: (flipped) => set({ flipped }),
            turns: 0,
            incrementTurns: () => set((state) => ({ turns: state.turns + 1 })),
            matches: 0,
            incrementMatches: () => set((state) => ({ matches: state.matches + 1 })),
            disabled: false,
            setDisabled: (disabled) => set({ disabled }),
            resetGame: () => {
                set({
                    gameStatus: GameStatus.START,
                    characters: null,
                    flipped: [],
                    turns: 0,
                    matches: 0,
                    disabled: false,
                });
            },
            restartGame: () =>
                set((state) => ({
                    flipped: [],
                    matches: 0,
                    turns: 0,
                    gameStatus: GameStatus.START,
                    characters: state.characters?.map(c => ({ ...c, matched: false })),
                })),
        }),
        {
            name: 'game-storage',
        }
    )
)