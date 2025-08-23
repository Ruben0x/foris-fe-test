import RickMortyLogo from "../../assets/Rick_and_Morty.svg";

import './GamePageLayout.scss'

interface Props {
    children?: React.ReactNode;
}

export const GamePageLayout = ({ children }: Props) => {
    return (
        <div>
            <div className="game-header">
                <img className="header-image" src={RickMortyLogo} />
                <p className="game-title">Juego de memoria</p>
            </div>
            <div>{children}</div>
        </div>
    )
}