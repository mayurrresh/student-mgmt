import { NextResponse } from 'next/server';
import connectDB from '../../../lib/db';
import Student from '../../../models/Student';
import bcrypt from 'bcryptjs';

// ✅ GET - Fetch all students or a single student by ID
export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const student = await Student.findById(id);
      if (!student) {
        return NextResponse.json(
          { success: false, error: 'Student not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: student }, { status: 200 });
    }

    const students = await Student.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: students }, { status: 200 });
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// ✅ POST - Create a new student (with password hashing)
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { name, email, password, age, course } = body;

    // Validate required fields
    if (!name || !email || !password || !age || !course) {
      return NextResponse.json(
        { success: false, error: 'All fields (including password) are required' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existing = await Student.findOne({ email });
    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Email already exists' },
        { status: 400 }
      );
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new student document
    const student = await Student.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      age,
      course,
      role: 'student'
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Student registered successfully',
        data: {
          id: student._id,
          name: student.name,
          email: student.email,
          course: student.course,
          age: student.age
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST Error:', error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Email already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// ✅ PUT - Update existing student details
export async function PUT(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Student ID is required' },
        { status: 400 }
      );
    }

    const body = await request.json();

    // If password is provided, hash it
    if (body.password) {
      body.password = await bcrypt.hash(body.password, 10);
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return NextResponse.json(
        { success: false, error: 'Student not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Student updated successfully', data: updatedStudent },
      { status: 200 }
    );
  } catch (error) {
    console.error('PUT Error:', error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Email already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// ✅ DELETE - Delete a student by ID
export async function DELETE(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Student ID is required' },
        { status: 400 }
      );
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return NextResponse.json(
        { success: false, error: 'Student not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Student deleted successfully', data: deletedStudent },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
