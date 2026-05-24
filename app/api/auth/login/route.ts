import { NextResponse } from "next/server";
import { createSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { pin } = await req.json();

    const validPin = process.env.ADMIN_PIN || "0000";

    if (pin !== validPin) {
      return NextResponse.json({ error: "Invalid PIN" }, { status: 401 });
    }

    const token = await createSession("1");

    const response = NextResponse.json({ success: true });

    response.cookies.set("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
