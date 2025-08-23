import reverseImage from "../../assets/rick-and-morty-31013.png";
import './ReverseCard.scss';


export const ReverseCard = () => {

    return (
        <div className="reverse-card">
            <img src={reverseImage} />
        </div>
    )
}