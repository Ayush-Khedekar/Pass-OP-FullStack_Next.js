import { NextResponse } from "next/server";
import { queryDB } from "@/config/db";
import * as passwordQueries from "@/config/db_manager/password";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { description, username, password } = body;

    if (!description || !username || !password) {
      return NextResponse.json({ status: false, message: "All fields are required" }, { status: 200 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ status: false, message: "Unauthorized" }, { status: 200 });
    }

    let userId: number;
    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      userId = decoded.id;
    } catch {
      return NextResponse.json({ status: false, message: "Invalid token" }, { status: 200 });
    }

    await queryDB(passwordQueries.insertPasswordQuery, {
      userId,
      description,
      username,
      password,
      isActive: 1
    });

    return NextResponse.json({ status: true, message: "Password saved successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: false, message: "Server error" }, { status: 200 });
  }
}
