import dbConnect from '../../../../lib/dbConnect';
import Event from '../../../../models/Event';
import Club from '../../../../models/Club';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function GET(request) {
  await dbConnect();
  try {
    const events = await Event.find({}).populate('club', 'name');
    return NextResponse.json({ success: true, data: events }, { status: 200 });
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
    const userId = decoded.id;
    const body = await request.json();
    const { title, description, date, venue, clubId } = body;
    const club = await Club.findById(clubId);
    if (!club) {
      return NextResponse.json({ success: false, message: 'Club not found' }, { status: 404 });
    }
    if (club.admin.toString() !== userId) {
      return NextResponse.json({ success: false, message: 'User is not the admin of this club' }, { status: 403 });
    }
    const event = await Event.create({ title, description, date, venue, club: clubId });
    return NextResponse.json({ success: true, data: event }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}