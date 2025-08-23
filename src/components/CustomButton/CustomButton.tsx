import './CustomButton.scss'

interface Props {
    title: string
    onClick?: () => void
    type: 'primary' | 'secondary'
    fullWidth?: boolean
    disabled?: boolean
}

export const CustomButton = ({ title, onClick, type, fullWidth, disabled }: Props) => {

    return (
        <button
            className={`${type === 'primary' ? 'button-primary' : 'button-secondary'} ${fullWidth ? 'full-width' : ''}`}
            onClick={onClick}
            disabled={disabled}
        >
            {title}
        </button>
    )
}