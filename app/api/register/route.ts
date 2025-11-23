import axios from 'axios';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const frontend_data = await req.json();

  const response = await axios.post(
    'http://localhost:3001/users',
    frontend_data
  );

  return NextResponse.json({
    message: 'User created successfully',
    data: response.data,
    status: 200,
  });
}
