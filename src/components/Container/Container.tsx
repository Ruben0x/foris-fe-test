import { useEffect, useState } from 'react';
import { getCharacters } from '../../api';
import { useGameStore } from '../../store/game/game.store';
import { CustomButton } from '../CustomButton';
import { GameStatus } from '../../enum';
import { CardItem } from '../../types';
import './Container.scss';

interface Props {
    title?: string
    children?: React.ReactNode;
}

export const Container = ({ children, title }: Props) => {

    const { setCharacters, gameStatus, setGameStatus, characters } = useGameStore()
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const fetchCharacters = async () => {
            setLoading(true)
            try {
                if (gameStatus !== GameStatus.START) return

                if (characters && characters.length > 0) return;

                const data = await getCharacters();
                const duplicated: CardItem[] = data.flatMap(c => [
                    { character: c, uniqueId: `${c.id}-1`, matched: false },
                    { character: c, uniqueId: `${c.id}-2`, matched: false }
                ]);

                setCharacters(duplicated)

            } catch (error) {
                console.error('Error fetching characters:', error);
            } finally {
                setLoading(false)
            }
        };
        fetchCharacters();
    }, [gameStatus, setCharacters]);

    const handleOnPlayStart = () => {
        setGameStatus(GameStatus.PLAYING)
    }

    return (
        <div className="container">{
            title &&
            <h2 className='container-title'>{title}</h2>
        }
            {loading ?
                <h1>Cargando...</h1> :
                <>
                    <div>
                        {children}
                    </div>
                    {
                        gameStatus === GameStatus.START &&
                        <div className='button-container'>
                            <CustomButton title="Jugar" type="primary" onClick={handleOnPlayStart} />
                        </div>
                    }
                </>
            }
        </div>
    )
}