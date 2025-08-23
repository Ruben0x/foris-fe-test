import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { isTokenExpired } from "../../api/auth/login"
import { useAuthStore } from "../../store/auth/auth.store"
import { useGameStore } from "../../store/game/game.store"
import { CardGrid, Container, GamePageLayout } from "../../components"
import { GameStatus } from "../../enum"

export const HomePage = () => {
    const { gameStatus } = useGameStore();
    const { user, refreshAccessToken } = useAuthStore()
    const navigate = useNavigate()

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
        const accessToken = user!.accessToken
        const isExpired = isTokenExpired(accessToken)

        if (isExpired) {
            refreshAccessToken()
        }
    }, [user, navigate]);

    return (
        <GamePageLayout>
            <Container title={gameStatus === GameStatus.START ? "Personajes" : ""}>
                <CardGrid />
            </Container>
        </GamePageLayout>
    )
}