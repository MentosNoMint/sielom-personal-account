import { NextRequest, NextResponse } from "next/server";
import { baseUrlClient } from "@/lib/api-client";
import { ScheduleResponse } from "@/widgets/schedule";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const weekId = searchParams.get("week_id");
    const { name } = await params;

    if (!weekId) {
      return NextResponse.json(
        { error: "week_id parameter is required" },
        { status: 400 },
      );
    }

    const encodedName = encodeURIComponent(name);

    const response = await baseUrlClient.get<ScheduleResponse[]>(
      `/schedule/api/lessons/teacher?teacherName=${encodedName}&week_id=${weekId}`,
    );

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error fetching teacher schedule:", error);
    return NextResponse.json(
      { error: "Failed to fetch teacher schedule" },
      { status: 500 },
    );
  }
}

