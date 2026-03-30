import { NextRequest, NextResponse } from "next/server";
import { apiOnecClient } from "@/lib/api-client";
import { PeriodsResponse } from "@/widgets/grade";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  try {
    const { userId } = await params;

    const response = await apiOnecClient.get<PeriodsResponse[]>(
      `/college/hs/assessment/periods/${userId}`,
    );

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error fetching periods:", error);
    return NextResponse.json(
      { error: "Failed to fetch periods" },
      { status: 500 },
    );
  }
}
