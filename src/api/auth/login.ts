import { AuthResponse, RefreshTokenResponse } from "../../types";

export const login = async (username: string, password: string): Promise<AuthResponse> => {

    try {
        const resp = await fetch(`${import.meta.env.VITE_LOGIN_API_URL}/login`, {
            // const resp = await fetch(`${process.env.LOGIN_API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({

                username: username,
                password: password,
                expiresInMins: 30,
            }),
        })

        const data = await resp.json();
        return data

    } catch (error) {
        console.log(error);
        throw error
    }
}

export const refreshToken = async (refreshToken: string): Promise<RefreshTokenResponse> => {

    try {

        const resp = await fetch(`${import.meta.env.VITE_LOGIN_API_URL}/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                refreshToken: refreshToken,
                expiresInMins: 60,
            }),
        })
        const data = await resp.json()
        return data
    } catch (error) {
        console.log(error);
        throw error
    }

}

export const isTokenExpired = (token: string): boolean => {
    if (!token) return true;

    try {
        const payloadBase64 = token.split('.')[1];
        if (!payloadBase64) return true;

        const payloadJson = atob(payloadBase64);
        const payload = JSON.parse(payloadJson);

        if (!payload.exp) return true;

        const now = Math.floor(Date.now() / 1000);

        return payload.exp < now;
    } catch (error) {
        console.error("Error al verificar expiración del token:", error);
        return true;
    }
}


