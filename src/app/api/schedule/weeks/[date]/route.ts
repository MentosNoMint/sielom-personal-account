import { NextRequest, NextResponse } from 'next/server';
import { baseUrlClient } from '@/lib/api-client';
import { WeekIdResponse } from '@/widgets/schedule';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ date: string }> }
) {
  try {
    const { date } = await params;

    const response = await baseUrlClient.get<WeekIdResponse[]>(
      `schedule/api/weeks/date/${date}`
    );

    return NextResponse.json(response.data);
  } catch (error) {
    console.error('Error fetching week ID:', error);
    return NextResponse.json(
      { error: 'Failed to fetch week ID' },
      { status: 500 }
    );
  }
}
