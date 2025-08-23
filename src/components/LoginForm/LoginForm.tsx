import { FormEvent, useState } from "react";
import RickMortyLogo from "../../assets/Rick_and_Morty.svg";
import { CustomButton } from "../CustomButton";
import { login } from "../../api/auth/login";
import { useAuthStore } from "../../store/auth/auth.store";
import { useNavigate } from "react-router-dom";
import './LoginForm.scss';

export const LoginForm = () => {

    const navigate = useNavigate()
    const [errorMessage, setErrorMessage] = useState<string>('')
    const [loading, setLoading] = useState(false)
    const { setUser } = useAuthStore.getState()


    const handleOnSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        setLoading(true);
        setErrorMessage('');

        const formData = new FormData(event.target as HTMLFormElement)
        const username = formData.get('username') as string
        const password = formData.get('password') as string

        try {
            const user = await login(username, password);

            if (!user.accessToken) {
                setErrorMessage('Credenciales incorrectas');
            } else {
                setUser(user);
                navigate('/')
            }
        } catch (err) {
            setErrorMessage('Error en el login. Intenta nuevamente.');
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="login-layout">
            <div className="login-form-container">
                <div className="p-24">
                    <img src={RickMortyLogo} />
                    <form className="login-form" onSubmit={handleOnSubmit}>
                        <div className="input-container">
                            <label htmlFor="username" className="input-title">Usuario</label>
                            <input
                                id="username"
                                type="text"
                                name="username"
                                className="input-form"
                                required
                            />
                        </div>
                        <div className="input-container">
                            <label htmlFor="password" className="input-title">Contraseña</label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                className="input-form"
                                required
                            />
                        </div>
                        {
                            errorMessage &&
                            <span className="error-message">{errorMessage}</span>
                        }
                        <div className="container-login-button">
                            <CustomButton title={loading ? "Cargado..." : "Iniciar sesión"} type="primary" fullWidth disabled={loading} />
                        </div>
                        <p className="form-forget-password">¿Olvidate tu usuario o contraseña?</p>
                    </form>
                </div>
            </div>
        </div>
    )
}