import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import Master from "@/models/Master";
import Student from "@/models/Student";

export async function POST(req) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    // ✅ Validate inputs
    if (!email?.trim() || !password?.trim())  {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    // ✅ Select correct model
    const UserModel = role.toLowerCase() === "master" ? Master : Student;

    // ✅ Find user & include password
    const user = await UserModel.findOne({ email: email.toLowerCase() }).select("+password");

    if (!user || !user.password) {
      return NextResponse.json(
        { success: false, error: "User not found or password not set" },
        { status: 404 }
      );
    }

    // ✅ Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // ✅ Generate JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    // ✅ Send response with cookie
    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      role: user.role,
      user: { id: user._id, name: user.name, email: user.email },
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 2 * 60 * 60,
      path: "/",
    });

    return response;
  } catch (err) {
    console.error("Login Error:", err);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
