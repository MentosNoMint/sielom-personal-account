import { NextRequest, NextResponse } from "next/server";
import { apiOnecClient } from "@/lib/api-client";
import { CreditBookResponse } from "@/widgets/grade";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ period: string; userId: string }> },
) {
  try {
    const { period, userId } = await params;

    const response = await apiOnecClient.get<CreditBookResponse[]>(
      `/college/hs/assessment/gradebook/${period}/${userId}`,
    );

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error fetching gradebook:", error);
    return NextResponse.json(
      { error: "Failed to fetch gradebook" },
      { status: 500 },
    );
  }
}
