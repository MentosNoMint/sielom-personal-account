import { NextRequest, NextResponse } from "next/server";
import { apiOnecClient } from "@/lib/api-client";
import { PerformanceResponse } from "@/widgets/grade";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ period: string; userId: string }> },
) {
  try {
    const { period, userId } = await params;

    const response = await apiOnecClient.get<PerformanceResponse[]>(
      `/college/hs/assessment/assessment/${period}/${userId}`,
    );

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error fetching performance assessment:", error);
    return NextResponse.json(
      { error: "Failed to fetch performance assessment" },
      { status: 500 },
    );
  }
}
