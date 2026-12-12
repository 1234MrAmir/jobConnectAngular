import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class JwtService {
    private readonly tokenKey = 'jwtToken';

    setToken(token: string, maxAgeSeconds: number = 60 * 60 * 24): void {
        const isHttps = window.location.protocol === 'https:';
        document.cookie =
            `${encodeURIComponent(this.tokenKey)}=${encodeURIComponent(token)}; ` +
            `path=/; ` +
            `max-age=${maxAgeSeconds}; ` +
            `SameSite=Lax` +
            (isHttps ? '; Secure' : '');
    }

    getToken(): string | null {
        const target = `${encodeURIComponent(this.tokenKey)}=`;
        const cookies = document.cookie ? document.cookie.split('; ') : [];

        for (const cookie of cookies) {
            if (cookie.startsWith(target)) {
                return decodeURIComponent(cookie.substring(target.length));
            }
        }
        return null;
    }

    removeToken(): void {
        const isHttps = window.location.protocol === 'https:';
        document.cookie =
            `${encodeURIComponent(this.tokenKey)}=; ` +
            `path=/; ` +
            `max-age=0; ` +
            `SameSite=Lax` +
            (isHttps ? '; Secure' : '');
    }

    hasToken(): boolean {
        return !!this.getToken();
    }
}