import User from '../../../../lib/models/user';  
import dbConnect from '../../../../lib/mongodb';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();

    const { userName, email, password } = body;

    if (!userName || !email || !password) {
      return NextResponse.json({ message: 'All fields required' }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: 'User already existed' }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log(hashedPassword);

    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
    });

    return NextResponse.json({ message: 'User Created', user }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: `Server Error, ${error}` }, { status: 500 });
  }
}
