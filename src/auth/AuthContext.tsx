
import { createContext, useState, type ReactNode } from "react";
import axios from "axios";
import api, { updateGameStartLink } from "../api/axios";

// 사용자 정보 타입
interface User {
    nickname: string;
    email?: string;
    profileImageUrl?: string | null;
}

// API 에러 응답 타입
interface ApiErrorResponse {
    code?: string;
    message?: string;
}

// Context에서 제공할 기능 타입
interface AuthContextType {
    user: User | null;
    login: (
        accessToken: string,
        userData: User,
        expiresAt?: string
    ) => void;
    logout: () => Promise<void>;
}

// Provider의 자식 요소 타입
interface AuthProviderProps {
    children: ReactNode;
}

// Context 생성
export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: AuthProviderProps) {

    // 저장된 로그인 정보 불러오기
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem("user");

        return savedUser ? JSON.parse(savedUser) : null;
    });

    // 로그인
    const login = (
        accessToken: string,
        userData: User,
        expiresAt?: string
    ): void => {
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("user", JSON.stringify(userData));

        if (expiresAt !== undefined) {
            localStorage.setItem(
                "accessTokenExpiresAt",
                expiresAt
            );
        }

        updateGameStartLink(accessToken);
        setUser(userData);
    };

    // 로그아웃
    const logout = async (): Promise<void> => {
        try {
            await api.post("/auth/logout");

            localStorage.removeItem("accessToken");
            localStorage.removeItem("accessTokenExpiresAt");
            localStorage.removeItem("user");

            delete api.defaults.headers.common["Authorization"];

            setUser(null);

        } catch (error: unknown) {
            if (axios.isAxiosError<ApiErrorResponse>(error)) {

                if (
                    error.response?.status === 409 &&
                    error.response?.data?.code === "GAME_IN_PROGRESS"
                ) {
                    alert("게임을 종료한 뒤 로그아웃하세요.");
                } else {
                    console.error("로그아웃 API 실패", error);

                    alert(
                        error.response?.data?.message ||
                        "로그아웃에 실패했습니다."
                    );
                }

            } else {
                console.error("로그아웃 오류", error);
                alert("로그아웃에 실패했습니다.");
            }
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
