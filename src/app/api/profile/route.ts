import { NextResponse } from "next/server";
import { queryDB } from "@/config/db";
import * as authQueries from "@/config/db_manager/auth";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export async function GET(req: Request) {
  try {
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

    // Fetch user profile from DB
    const users = await queryDB(authQueries.getUserByIdQuery, { id: userId });

    if (users.length === 0) {
      return NextResponse.json({ status: false, message: "User not found" }, { status: 200 });
    }

    const user = users[0];
    return NextResponse.json({
      status: true,
      data: {
        fullname: user.fullName,
        email: user.email,
        contact: user.contact,
        username: user.username,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: false, message: "Server error" }, { status: 200 });
  }
}
