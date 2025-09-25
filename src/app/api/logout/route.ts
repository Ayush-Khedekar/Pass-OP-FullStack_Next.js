import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const response = NextResponse.json({ status: true, message: "Logged out successfully" });

    // Clear auth_token cookie
    response.cookies.set({
      name: "auth_token",
      value: "",
      path: "/",
      maxAge: 0,
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: false, message: "Server error" }, { status: 500 });
  }
}
