import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization") || "";
    const cookieHeader = req.headers.get("cookie") || "";

    const apiBase = process.env.API_HOST_OAUTH_PROD;
    if (!apiBase) {
      throw new Error("API_HOST_OAUTH_PROD is not defined");
    }

    const response = await axios.delete(
      `${apiBase}/api/auth/user/logout`,
      {
        headers: {
          Authorization: authHeader,
          Cookie: cookieHeader,
        },
      }
    );

    const nextResponse = NextResponse.json(response.data, {
      status: response.status,
    });

    const setCookie = response.headers["set-cookie"];
    if (setCookie) {
      setCookie.forEach((cookie) => {
        nextResponse.headers.append("Set-Cookie", cookie);
      });
    }

    return nextResponse;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error("Logout proxy error:", error.message);
      const status = error.response?.status || 500;
      return NextResponse.json(
        { message: "Logout failed or already logged out" },
        { status }
      );
    }

    console.error("Logout proxy error:", error);
    return NextResponse.json(
      { message: "Logout failed or already logged out" },
      { status: 500 }
    );
  }
}
