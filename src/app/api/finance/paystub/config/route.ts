import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { appendAuthCookies, authErrorResponse, requireAuth } from "@/lib/server-auth";

const configPath = path.join(process.cwd(), "src/data/paystub-config.json");

export async function GET(req: Request) {
  const fallbackConfig = {
    startDate: "2024-01-01",
    endDate: "2026-12-31",
  };

  try {
    const auth = await requireAuth(req);

    if (!fs.existsSync(configPath)) {
      return appendAuthCookies(NextResponse.json(fallbackConfig), auth);
    }
    const data = fs.readFileSync(configPath, "utf-8");
    return appendAuthCookies(NextResponse.json(JSON.parse(data)), auth);
  } catch (error) {
    const authError = authErrorResponse(error);
    if (authError) return authError;

    console.error("Failed to read paystub config:", error);
    return NextResponse.json(fallbackConfig);
  }
}

export async function POST(req: Request) {
  try {
    const auth = await requireAuth(req);
    const body = await req.json();
    const { startDate, endDate } = body;

    if (!startDate || !endDate) {
      return appendAuthCookies(
        NextResponse.json({ message: "Missing dates" }, { status: 400 }),
        auth,
      );
    }

    const configDir = path.dirname(configPath);
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true });
    }

    fs.writeFileSync(
      configPath,
      JSON.stringify({ startDate, endDate }, null, 2),
    );

    return appendAuthCookies(NextResponse.json({ success: true }), auth);
  } catch (error) {
    const authError = authErrorResponse(error);
    if (authError) return authError;

    console.error("Failed to write paystub config:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
