import { NextRequest, NextResponse } from "next/server";
import {
  appendAuthCookies,
  authErrorResponse,
  requireAuth,
} from "@/lib/server-auth";

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAuth(req);

    return appendAuthCookies(
      NextResponse.json({ data: { user: auth.user } }),
      auth,
    );
  } catch (error: unknown) {
    const authError = authErrorResponse(error);
    if (authError) return authError;

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
