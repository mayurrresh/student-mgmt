import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Student from "@/models/Student";
import Master from "@/models/Master";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const { name, email, password, role, course, age } = body;

    // 🧹 Normalize inputs
    const trimmedName = name?.trim();
    const trimmedEmail = email?.trim().toLowerCase();
    const trimmedPassword = password?.trim();
    const trimmedRole = role?.trim().toLowerCase();
    const trimmedCourse = course?.trim();
    const numericAge = age ? Number(age) : null;

    // ✅ Basic validation
    if (!trimmedName || !trimmedEmail || !trimmedPassword || !trimmedRole) {
      return NextResponse.json(
        { error: "Name, email, password, and role are required" },
        { status: 400 }
      );
    }

    // ✅ Master registration
    if (trimmedRole === "master") {
      const existingMaster = await Master.findOne({ email: trimmedEmail });
      if (existingMaster) {
        return NextResponse.json(
          { error: "Master already exists" },
          { status: 400 }
        );
      }

      const hashed = await bcrypt.hash(trimmedPassword, 10);
      const master = await Master.create({
        name: trimmedName,
        email: trimmedEmail,
        password: hashed,
        role: "master",
      });

      return NextResponse.json(
        { message: "Master registered successfully", master },
        { status: 201 }
      );
    }

    // ✅ Student registration
    if (trimmedRole === "student") {
      if (!trimmedCourse) {
        return NextResponse.json(
          { error: "Course is required for students" },
          { status: 400 }
        );
      }

      if (!numericAge || isNaN(numericAge) || numericAge < 5) {
        return NextResponse.json(
          { error: "Valid age is required for students" },
          { status: 400 }
        );
      }

      const existingStudent = await Student.findOne({ email: trimmedEmail });
      if (existingStudent) {
        return NextResponse.json(
          { error: "Student already exists" },
          { status: 400 }
        );
      }

      const hashed = await bcrypt.hash(trimmedPassword, 10);
      const student = await Student.create({
        name: trimmedName,
        email: trimmedEmail,
        password: hashed,
        course: trimmedCourse,
        age: numericAge,
        role: "student",
      });

      return NextResponse.json(
        { message: "Student registered successfully", student },
        { status: 201 }
      );
    }

    // 🔹 Invalid role fallback
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  } catch (err) {
    console.error("❌ Register API Error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
