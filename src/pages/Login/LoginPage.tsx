import { useEffect } from "react";
import { useAuthStore } from "../../store/auth/auth.store"
import { useNavigate } from "react-router-dom";
import { LoginForm } from "../../components";

export const LoginPage = () => {

    const { user } = useAuthStore.getState()
    const navigate = useNavigate()

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    return (
        <div>
            <LoginForm />
        </div>
    )
}