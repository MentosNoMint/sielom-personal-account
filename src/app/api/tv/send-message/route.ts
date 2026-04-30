import { NextResponse } from "next/server";
import axios from "axios";
import { appendAuthCookies, authErrorResponse, requireAuth } from "@/lib/server-auth";

const getFirstName = (fullName: string) => {
  return fullName.trim().split(/\s+/)[1] || fullName.trim();
};

const getTvMessagesUrl = () => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_BASE_URL is not defined");
  }

  return new URL("/schedule/api/slider/messages", baseUrl).toString();
};

const getTvApiKey = () => {
  const apiKey = process.env.TV_API_KEY;

  if (!apiKey) {
    throw new Error("TV_API_KEY is not defined");
  }

  return apiKey;
};

export async function POST(req: Request) {
  try {
    const auth = await requireAuth(req);
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return appendAuthCookies(
        NextResponse.json(
          { success: false, error: "Message is required" },
          { status: 400 },
        ),
        auth,
      );
    }

    const data = {
      message,
      author: getFirstName(auth.user.full_name),
      group: auth.user.group_name.trim(),
    };

    const response = await axios.post(getTvMessagesUrl(), data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getTvApiKey()}`,
      },
    });

    return appendAuthCookies(
      NextResponse.json(response.data, { status: response.status }),
      auth,
    );
  } catch (error) {
    const authError = authErrorResponse(error);
    if (authError) return authError;

    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data || {
          success: false,
          error: "Failed to send TV message",
        },
        { status: error.response?.status || 500 },
      );
    }

    console.error("TV message proxy error:", error);
    return NextResponse.json(
      { success: false, error: "Invalid request payload" },
      { status: 400 },
    );
  }
}
