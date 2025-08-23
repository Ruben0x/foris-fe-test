import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthResponse } from "../../types";
import { refreshToken } from "../../api/auth/login";

interface UserState {
    user: AuthResponse | null
    setUser: (user: AuthResponse) => void
    logout: () => void
    refreshAccessToken: () => void
}

export const useAuthStore = create<UserState>()(
    persist(
        (set, get) => ({
            user: null,
            setUser: (user) => set({ user }),
            logout: () => set({ user: null }),
            refreshAccessToken: async () => {
                const { user } = get()
                if (!user?.refreshToken) return
                try {
                    const resp = await refreshToken(user.refreshToken)
                    set({
                        user: {
                            ...user,
                            accessToken: resp.accessToken,
                            refreshToken: resp.refreshToken
                        }
                    });
                } catch (error) {
                    console.error("Refresh token failed", error);
                    set({ user: null });
                }
            },
        }),
        {
            name: 'auth-storage',
        }
    )
)