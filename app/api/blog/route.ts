import axios from 'axios';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: Request) {
  const frontend_data = await req.json();

  const response = await axios.post(
    'http://localhost:3001/posts',
    frontend_data
  );

  return NextResponse.json({
    message: 'Blog created Successfully',
    data: response.data,
    status: 200,
  });
}

export async function GET(req: NextRequest) {
  const nextUrl = req.nextUrl;

  // Get pagination parameters
  const limit = parseInt(nextUrl.searchParams.get('limit') || '10', 10);
  const offset = parseInt(nextUrl.searchParams.get('offset') || '0', 10);
  const userId = nextUrl.searchParams.get('userId');

  // Build query parameters for json-server
  const queryParams = new URLSearchParams();
  if (userId) {
    queryParams.append('userId', userId);
  }
  queryParams.append('_limit', limit.toString());
  queryParams.append('_start', offset.toString());

  const baseUrl = 'http://localhost:3001/posts';
  const url = `${baseUrl}?${queryParams.toString()}`;

  const response = await axios.get(url);

  // Get total count for pagination info
  const totalResponse = await axios.get(
    userId ? `${baseUrl}?userId=${userId}` : baseUrl
  );
  const total = Array.isArray(totalResponse.data)
    ? totalResponse.data.length
    : 0;
  const hasMore = offset + response.data.length < total;

  return NextResponse.json({
    message: 'Blog Fetched Successfully',
    data: response.data,
    status: 200,
    pagination: {
      limit,
      offset,
      total,
      hasMore,
    },
  });
}
