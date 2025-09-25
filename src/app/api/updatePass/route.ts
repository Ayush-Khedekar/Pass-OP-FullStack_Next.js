import { NextResponse } from "next/server";
import { queryDB } from "@/config/db";
import * as passwordQueries from "@/config/db_manager/password";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, description, username, password } = body;

    if (!id || !description || !username || !password) {
      return NextResponse.json({ status: false, message: "All fields are required" }, { status: 200 });
    }

    // Get JWT from cookie
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) return NextResponse.json({ status: false, message: "Unauthorized" }, { status: 200 });

    let userId: number;
    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      userId = decoded.id;
    } catch {
      return NextResponse.json({ status: false, message: "Invalid token" }, { status: 200 });
    }

    // Update password in DB
    await queryDB(passwordQueries.updatePasswordQuery, {
      id,
      userId,
      description,
      username,
      password,
    });

    return NextResponse.json({ status: true, message: "Password updated successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: false, message: "Server error" }, { status: 200 });
  }
}
