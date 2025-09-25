import { NextResponse } from "next/server";
import { queryDB } from "@/config/db";
import * as authQueries from "@/config/db_manager/auth";
import bcrypt from "bcryptjs";
import { DateTime } from "mssql";

// Helper to generate username
function generateUsername(fullName: string) {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const cleanName = fullName.replace(/\s+/g, "").toLowerCase();
  return `${cleanName}${randomNum}`;
}

// Helper to generate password
function generatePassword(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

// Validation functions
function isValidFullName(fullName: string) {
  return typeof fullName === "string" && fullName.trim().length >= 3;
}

function isValidEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidContact(contact: string) {
  const contactRegex = /^[0-9]{10}$/;
  return contactRegex.test(contact);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, contact } = body;

    // Input validation
    if (!isValidFullName(fullName)) {
      return NextResponse.json({ status: false, message: "Full Name must be at least 3 characters long" }, { status: 200 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ status: false, message: "Invalid email format" }, { status: 200 });
    }
    if (!isValidContact(contact)) {
      return NextResponse.json({ status: false, message: "Contact must be 10-15 digits" }, { status: 200 });
    }

    // Check if user already exists
    const existingUser = await queryDB(authQueries.checkUserByContactEmailQuery, { contact, email });
    if (existingUser.length > 0) {
      return NextResponse.json({ status: false, message: "User with this email or contact already exists" }, { status: 200 });
    }

    const username = generateUsername(fullName);
    const password = generatePassword(10);

    const hashedPassword = await bcrypt.hash(password, 10);

    await queryDB(authQueries.createUserQuery, {
      fullName,
      email,
      contact,
      username,
      password: hashedPassword,
      createdAt: new Date()
    });

    return NextResponse.json({
      status: true,
      message: "User registered successfully",
      data: { username, password },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: false, message: "Server error" }, { status: 200 });
  }
}
