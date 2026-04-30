import { NextRequest, NextResponse } from "next/server";
import { apiOnecClient } from "@/lib/api-client";
import { PeriodsResponse } from "@/widgets/grade";
import { appendAuthCookies, authErrorResponse, requireAuth } from "@/lib/server-auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  try {
    const auth = await requireAuth(request);
    const { userId } = await params;

    if (userId !== auth.user.one_c_user_id) {
      return appendAuthCookies(
        NextResponse.json({ error: "Forbidden" }, { status: 403 }),
        auth,
      );
    }

    const response = await apiOnecClient.get<PeriodsResponse[]>(
      `/college/hs/assessment/periods/${userId}`,
    );

    return appendAuthCookies(NextResponse.json(response.data), auth);
  } catch (error) {
    const authError = authErrorResponse(error);
    if (authError) return authError;

    console.error("Error fetching periods:", error);
    return NextResponse.json(
      { error: "Failed to fetch periods" },
      { status: 500 },
    );
  }
}
