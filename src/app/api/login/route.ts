import { NextResponse } from "next/server";
import { queryDB } from "@/config/db";
import * as authQueries from "@/config/db_manager/auth";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

// Validation helpers
function isValidUsername(username: string) {
  return typeof username === "string" && username.trim().length >= 3;
}

function isValidPassword(password: string) {
  return typeof password === "string" && password.length >= 6;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, password } = body;

    // Validate input
    if (!isValidUsername(username)) {
      return NextResponse.json(
        { status: false, message: "Username must be at least 3 characters long" },
        { status: 200 }
      );
    }

    if (!isValidPassword(password)) {
      return NextResponse.json(
        { status: false, message: "Password must be at least 6 characters long" },
        { status: 200 }
      );
    }

    const users = await queryDB(authQueries.getUserByUsernameQuery, { username });
    if (users.length === 0) {
      return NextResponse.json({ status: false, message: "Invalid credentials" }, { status: 200 });
    }

    const user = users[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json({ status: false, message: "Invalid credentials" }, { status: 200 });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: "1h" });

    // Set token as HttpOnly cookie
    const response = NextResponse.json({ status: true, message: "Login successful" });
    response.cookies.set("auth_token", token, {
      httpOnly: true,
      maxAge: 3600,
      path: "/",
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: false, message: "Server error" }, { status: 200 });
  }
}
