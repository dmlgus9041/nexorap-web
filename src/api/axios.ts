
import axios, {
    type AxiosError,
    type InternalAxiosRequestConfig,
} from "axios";

// API 에러 응답 타입
interface ApiErrorResponse {
    code?: string;
    message?: string;
}

// 토큰 재발급 응답 타입
interface ReissueResponse {
    accessToken: string;
    accessTokenExpiresAt: string;
}

// Axios 요청 설정에 _retry 속성 추가
declare module "axios" {
    interface InternalAxiosRequestConfig {
        _retry?: boolean;
    }
}

const api = axios.create({
    baseURL: "https://nexorap.kro.kr/api/v1",
});

const API = "https://nexorap.kro.kr/api/v1";
const SCHEME = "nexorap-game";

// 게임 시작 링크 주소 갱신
export const updateGameStartLink = (token: string): void => {
    const startGame = document.getElementById("startGame");

    if (startGame instanceof HTMLAnchorElement && token) {
        startGame.href =
            `${SCHEME}://start?api=${encodeURIComponent(API)}` +
            `&token=${encodeURIComponent(token)}`;
    }
};

// 요청 시 Access Token 자동 첨부
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const accessToken = localStorage.getItem("accessToken");

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    }
);

// 동시에 발생한 재발급 요청 공유
let refreshPromise: Promise<string> | null = null;

// API 응답 및 에러 처리
api.interceptors.response.use(
    (response) => response,

    async (error: AxiosError<ApiErrorResponse>) => {
        const originalRequest = error.config;

        if (!originalRequest) {
            return Promise.reject(error);
        }

        const status = error.response?.status;
        const code = error.response?.data?.code;

        // Access Token 만료
        if (
            status === 401 &&
            code === "TOKEN_EXPIRED" &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("/auth/reissue")
        ) {
            originalRequest._retry = true;

            try {
                if (!refreshPromise) {
                    const expiredToken =
                        localStorage.getItem("accessToken");

                    if (!expiredToken) {
                        throw new Error("Access Token이 없습니다.");
                    }

                    refreshPromise = api
                        .post<ReissueResponse>(
                            "/auth/reissue",
                            null,
                            {
                                headers: {
                                    Authorization: `Bearer ${expiredToken}`,
                                },
                            }
                        )
                        .then((response) => {
                            const newAccessToken =
                                response.data.accessToken;

                            localStorage.setItem(
                                "accessToken",
                                newAccessToken
                            );

                            localStorage.setItem(
                                "accessTokenExpiresAt",
                                response.data.accessTokenExpiresAt
                            );

                            // 게임 시작 링크도 새 토큰으로 갱신
                            updateGameStartLink(newAccessToken);

                            return newAccessToken;
                        })
                        .finally(() => {
                            refreshPromise = null;
                        });
                }

                const newAccessToken = await refreshPromise;

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                return api(originalRequest);

            } catch (refreshError: unknown) {
                const refreshCode = axios.isAxiosError<ApiErrorResponse>(
                    refreshError
                )
                    ? refreshError.response?.data?.code
                    : undefined;

                if (
                    refreshCode === "SESSION_EXPIRED" ||
                    refreshCode === "INVALID_TOKEN" ||
                    refreshCode === "AUTHENTICATION_REQUIRED"
                ) {
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("accessTokenExpiresAt");
                    localStorage.removeItem("user");

                    window.location.href = "/";
                }

                return Promise.reject(refreshError);
            }
        }

        // 로그인 세션 만료
        if (status === 401 && code === "SESSION_EXPIRED") {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("accessTokenExpiresAt");
            localStorage.removeItem("user");

            window.location.href = "/";
        }

        return Promise.reject(error);
    }
);

export default api;
