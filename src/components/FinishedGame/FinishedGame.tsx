import { useGameStore } from "../../store/game/game.store"
import { Container } from "../Container"
import { CustomButton } from "../CustomButton"
import './FinishedGame.scss'

export const FinishedGame = () => {

    const { turns, resetGame, restartGame } = useGameStore()

    const handleOnRepeat = () => {
        restartGame()
    }

    const handleOnStart = () => {
        resetGame()
    }

    return (
        <Container>
            <div>
                <h1>¡Felicitaciones!</h1>
                <p>Terminaste el juego con {turns} turnos</p>
                <div className="button-container">
                    <CustomButton title="Repetir" type="primary" onClick={handleOnRepeat} />
                    <CustomButton title="Inicio" type="secondary" onClick={handleOnStart} />
                </div>
            </div>
        </Container>
    )
}