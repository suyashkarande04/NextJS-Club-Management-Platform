import dbConnect from '../../../../lib/dbConnect';
import Club from '../../../../models/Club';
import User from '../../../../models/User';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function GET(request) {
  await dbConnect();
  try {
    const clubs = await Club.find({}).populate('admin', 'username email');
    return NextResponse.json({ success: true, data: clubs }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  await dbConnect();
  try {
    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ success: false, message: 'Not authorized' }, { status: 401 });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Only admins can create clubs' }, { status: 403 });
    }
    const body = await request.json();
    const { name, description } = body;
    const club = await Club.create({ name, description, admin: decoded.id });
    return NextResponse.json({ success: true, data: club }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}