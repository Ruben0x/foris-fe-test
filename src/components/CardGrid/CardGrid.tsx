import { useEffect } from "react";
import { CharacterCard } from "../CharacterCard";
import { ReverseCard } from "../ReverseCard";
import { useGameStore } from "../../store/game/game.store";
import { GameStatus } from "../../enum";
import { FinishedGame } from "../FinishedGame";
import "./CardGrid.scss";

export const CardGrid = () => {
    const {
        characters,
        gameStatus,
        flipped,
        setFlipped,
        turns,
        incrementTurns,
        matches,
        incrementMatches,
        disabled,
        setDisabled,
        setCharacters,
        setGameStatus
    } = useGameStore();


    const totalPairs = characters ? characters.length / 2 : 0

    useEffect(() => {

        if (gameStatus === GameStatus.PLAYING && matches === totalPairs && totalPairs > 0) {
            setGameStatus(GameStatus.FINISHED);
        }
    }, [matches, totalPairs, gameStatus, setGameStatus]);


    useEffect(() => {
        if (gameStatus === GameStatus.PLAYING && characters && characters.length > 0) {

            const shuffled = [...characters].sort(() => Math.random() - 0.5);
            setCharacters(shuffled);

            const allIds = shuffled.map(c => c.uniqueId);
            setFlipped([...allIds]);

            const timer = setTimeout(() => {
                setFlipped([...[]]);
            }, 3000);

            return () => clearTimeout(timer)

        }
    }, [gameStatus, setCharacters, setFlipped]);

    useEffect(() => {
        if (gameStatus === GameStatus.START && characters && characters.length > 0) {
            setFlipped([]);
        }
    }, [gameStatus, characters, setFlipped]);


    const handleCardClick = (uniqueId: string) => {
        if (disabled) return;
        if (flipped.includes(uniqueId) || characters?.find(c => c.uniqueId === uniqueId)?.matched) return;

        const newFlipped = [...flipped, uniqueId];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setDisabled(true);
            incrementTurns();
            const [firstId, secondId] = newFlipped;
            const firstCard = characters?.find(c => c.uniqueId === firstId);
            const secondCard = characters?.find(c => c.uniqueId === secondId);

            if (firstCard && secondCard && firstCard.character.id === secondCard.character.id) {
                incrementMatches();
                setCharacters(
                    characters!.map(c =>
                        c.character.id === firstCard.character.id ? { ...c, matched: true } : c
                    )
                );
                setTimeout(() => {
                    setFlipped([]);
                    setDisabled(false);
                }, 1000);
            } else {
                setTimeout(() => {
                    setFlipped([]);
                    setDisabled(false);
                }, 1000);
            }
        }
    };

    if (gameStatus === GameStatus.FINISHED) {
        return <FinishedGame />
    }

    return (
        <>
            {gameStatus === GameStatus.PLAYING && (
                <div className="info-counter">
                    <span>{`Aciertos: ${matches}`}</span>
                    <span>{`Turnos: ${turns}`}</span>
                </div>
            )}
            <div className="card-grid">
                {characters?.map(card => {

                    const isFlipped =
                        gameStatus === GameStatus.START ||
                        flipped.includes(card.uniqueId) ||
                        card.matched;

                    return (
                        <div
                            key={card.uniqueId}
                            onClick={() => handleCardClick(card.uniqueId)}
                            style={{ cursor: card.matched ? "default" : "pointer" }}
                            className="container-card"
                        >
                            {isFlipped ? (
                                <CharacterCard character={card.character} />
                            ) : (
                                <ReverseCard />
                            )}
                        </div>
                    );
                })}
            </div>
        </>
    );
};

