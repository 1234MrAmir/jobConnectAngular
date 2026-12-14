import { Injectable } from '@angular/core';
import { IJwtUserData } from './ICommonInterface';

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

    getDecodedPayload(): Record<string, any> | null {
    const token = this.getToken();
    if (!token) return null;

    const parts = token.split('.');
    if (parts.length !== 3) return null;

    try {
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
      const jsonStr = decodeURIComponent(
        atob(padded)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonStr);
    } catch {
      return null;
    }
  }

 getUserData(): IJwtUserData | null {
  const payload = this.getDecodedPayload();
  if (!payload) return null;

  const userId =
    payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] ??
    payload['nameid'] ??
    payload['sub'] ??
    payload['userId'] ??
    '';

  const username =
    payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] ??
    payload['unique_name'] ??
    payload['name'] ??
    payload['username'] ??
    '';

  const role =
    payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ??
    payload['role'] ??
    payload['roles'] ??
    '';

  const email =
    payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] ??
    payload['email'] ??
    '';

  return {
    userId: String(userId),
    username: String(username),
    role: Array.isArray(role) ? String(role[0] ?? '') : String(role),
    email: String(email),
  };
}
}