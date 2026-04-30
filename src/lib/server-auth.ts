import axios from "axios";
import { NextResponse } from "next/server";
import { BackendAuthUser } from "@/types/auth.types";

type AuthResponse = {
  data?: {
    user?: BackendAuthUser;
  };
};

type ProfileResponse = {
  user_id: string;
  name: string;
  group: string;
  group_id: string;
  status: string;
};

type ProfileWrappedResponse = {
  data?: ProfileResponse;
};

type ServerAuthUser = Pick<
  BackendAuthUser,
  "one_c_user_id" | "one_c_group_id" | "full_name" | "status" | "group_name"
> &
  Partial<Pick<BackendAuthUser, "phone_number">>;

type CachedRefresh = {
  expiresAt: number;
  promise: Promise<AuthContext>;
};

const REFRESH_CACHE_TTL_MS = 5000;
const refreshCache = new Map<string, CachedRefresh>();

export class AuthRouteError extends Error {
  status: number;
  data: unknown;

  constructor(status: number, data: unknown) {
    super("Authentication failed");
    this.status = status;
    this.data = data;
  }
}

export type AuthContext = {
  user: ServerAuthUser;
  setCookieHeaders: string[];
};

const getSetCookieHeaders = (setCookie?: string | string[]) => {
  if (!setCookie) return [];
  return Array.isArray(setCookie) ? setCookie : [setCookie];
};

const getAuthHeaders = (req: Request) => ({
  Authorization: req.headers.get("authorization") || "",
  Cookie: req.headers.get("cookie") || "",
});

const getRefreshCacheKey = (req: Request) => {
  return req.headers.get("cookie") || req.headers.get("authorization") || "anonymous";
};

const getApiBase = () => {
  const apiBase = process.env.API_HOST_OAUTH_PROD;

  if (!apiBase) {
    throw new AuthRouteError(500, { message: "API_HOST_OAUTH_PROD is not defined" });
  }

  return apiBase;
};

const normalizeProfile = (profile: ProfileResponse): ServerAuthUser => ({
  one_c_user_id: profile.user_id,
  one_c_group_id: profile.group_id,
  full_name: profile.name,
  status: profile.status,
  group_name: profile.group,
});

export const requireAuth = async (req: Request): Promise<AuthContext> => {
  const apiBase = getApiBase();

  try {
    const response = await axios.get<ProfileWrappedResponse | ProfileResponse>(
      `${apiBase}/auth/user/data`,
      {
        headers: getAuthHeaders(req),
      },
    );

    const profile = "user_id" in response.data ? response.data : response.data?.data;

    if (!profile) {
      throw new AuthRouteError(401, { message: "Unauthorized" });
    }

    return {
      user: normalizeProfile(profile),
      setCookieHeaders: getSetCookieHeaders(response.headers["set-cookie"]),
    };
  } catch (error) {
    if (error instanceof AuthRouteError) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        return requireAuthWithRefresh(req);
      }

      throw new AuthRouteError(
        error.response?.status || 401,
        error.response?.data || { message: "Unauthorized" },
      );
    }

    throw new AuthRouteError(401, { message: "Unauthorized" });
  }
};

export const requireAuthWithRefresh = async (
  req: Request,
): Promise<AuthContext> => {
  const cacheKey = getRefreshCacheKey(req);
  const cached = refreshCache.get(cacheKey);

  if (cached && cached.expiresAt > Date.now()) {
    return cached.promise;
  }

  const promise = refreshAuth(req);

  refreshCache.set(cacheKey, {
    expiresAt: Date.now() + REFRESH_CACHE_TTL_MS,
    promise,
  });

  try {
    return await promise;
  } catch (error) {
    refreshCache.delete(cacheKey);
    throw error;
  }
};

const refreshAuth = async (req: Request): Promise<AuthContext> => {
  const apiBase = getApiBase();

  try {
    const response = await axios.get<AuthResponse>(`${apiBase}/auth/user/refresh`, {
      headers: getAuthHeaders(req),
    });

    const user = response.data?.data?.user;

    if (!user) {
      throw new AuthRouteError(401, { message: "Unauthorized" });
    }

    return {
      user,
      setCookieHeaders: getSetCookieHeaders(response.headers["set-cookie"]),
    };
  } catch (error) {
    if (error instanceof AuthRouteError) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      throw new AuthRouteError(
        error.response?.status || 401,
        error.response?.data || { message: "Unauthorized" },
      );
    }

    throw new AuthRouteError(401, { message: "Unauthorized" });
  }
};

export const appendAuthCookies = <T extends NextResponse>(
  response: T,
  auth: AuthContext,
) => {
  auth.setCookieHeaders.forEach((cookie) => {
    response.headers.append("Set-Cookie", cookie);
  });

  return response;
};

export const authErrorResponse = (error: unknown) => {
  if (error instanceof AuthRouteError) {
    return NextResponse.json(error.data, { status: error.status });
  }

  return null;
};
