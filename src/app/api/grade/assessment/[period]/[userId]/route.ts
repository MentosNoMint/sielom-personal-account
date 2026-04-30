import { NextRequest, NextResponse } from "next/server";
import { apiOnecClient } from "@/lib/api-client";
import { PerformanceResponse } from "@/widgets/grade";
import { appendAuthCookies, authErrorResponse, requireAuth } from "@/lib/server-auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ period: string; userId: string }> },
) {
  try {
    const auth = await requireAuth(request);
    const { period, userId } = await params;

    if (userId !== auth.user.one_c_user_id) {
      return appendAuthCookies(
        NextResponse.json({ error: "Forbidden" }, { status: 403 }),
        auth,
      );
    }

    const response = await apiOnecClient.get<PerformanceResponse[]>(
      `/college/hs/assessment/assessment/${period}/${userId}`,
    );

    return appendAuthCookies(NextResponse.json(response.data), auth);
  } catch (error) {
    const authError = authErrorResponse(error);
    if (authError) return authError;

    console.error("Error fetching performance assessment:", error);
    return NextResponse.json(
      { error: "Failed to fetch performance assessment" },
      { status: 500 },
    );
  }
}
