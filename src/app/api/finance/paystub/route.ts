import { NextResponse } from "next/server";
import axios from "axios";
import {
  appendAuthCookies,
  authErrorResponse,
  requireAuthWithRefresh,
} from "@/lib/server-auth";

export async function POST(req: Request) {
  try {
    const auth = await requireAuthWithRefresh(req);
    const body = await req.json();
    const { startdate, enddate } = body;
    const phone = auth.user.phone_number;

    if (!phone) {
      return appendAuthCookies(
        NextResponse.json({ message: "Не найден телефон пользователя" }, { status: 403 }),
        auth,
      );
    }

    const payload = {
      startdate: `${startdate}T00:00:00`,
      enddate: `${enddate}T23:59:59`,
      phone,
    };

    const oneCApiUrl = process.env.ONE_C_API_URL_PAYSTUB || "";
    const oneCAuthToken = process.env.ONE_C_AUTH_TOKEN_PAYSTUB || "";
    const oneCUsername = process.env.ONE_C_USERNAME_PAYSTUB || "";
    const oneCPassword = process.env.ONE_C_PASSWORD_PAYSTUB || "";

    const basicAuth = Buffer.from(`${oneCUsername}:${oneCPassword}`).toString(
      "base64",
    );

    const response = await axios.get(oneCApiUrl, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${basicAuth}`,
        authtoken: oneCAuthToken,
      },
      data: payload,
      responseType: "text",
    });

    const base64Data =
      typeof response.data === "string" ? response.data : response.data.data;
    const pdfBuffer = Buffer.from(base64Data, "base64");

    return appendAuthCookies(
      new NextResponse(pdfBuffer, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="paystub.pdf"`,
        },
      }),
      auth,
    );
  } catch (error) {
    const authError = authErrorResponse(error);
    if (authError) return authError;

    console.error("Ошибка при запросе к 1С:", error);
    return NextResponse.json({ message: "Ошибка ресурса" }, { status: 500 });
  }
}
