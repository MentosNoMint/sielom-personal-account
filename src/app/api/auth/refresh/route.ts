import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization") || "";
    const cookieHeader = req.headers.get("cookie") || "";

    const apiBase = process.env.API_HOST_OAUTH_PROD;
    if (!apiBase) {
      throw new Error("API_HOST_OAUTH_PROD is not defined");
    }

    const response = await axios.get(
      `${apiBase}/api/auth/user/refresh`,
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
      const status = error.response?.status || 500;
      const data = error.response?.data || { message: "Internal Server Error" };
      return NextResponse.json(data, { status });
    }

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
