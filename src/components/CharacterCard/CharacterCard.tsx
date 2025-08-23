import { Character } from "../../types";
import './CharacterCard.scss';

interface Props {
    character: Character;
}

export const CharacterCard = ({ character }: Props) => {

    return (
        <div className="character-card">
            <img src={character.image} alt={character.name} />
            <h2 className="character-title">{character.name}</h2>
            <p>{character.status} - {character.species}</p>
        </div>
    )
}