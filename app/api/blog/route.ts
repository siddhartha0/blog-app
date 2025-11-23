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

// export async function GET(req: NextRequest) {
//   const nextUrl = req.nextUrl;

//   // Get pagination parameters
//   const limit = parseInt(nextUrl.searchParams.get('limit') || '10', 10);
//   const offset = parseInt(nextUrl.searchParams.get('offset') || '0', 10);
//   const userId = nextUrl.searchParams.get('userId');

//   const title = nextUrl.searchParams.get('title');
//   const excerpt = nextUrl.searchParams.get('excerpt');

//   // Build query parameters for json-server
//   const queryParams = new URLSearchParams();
//   if (userId) {
//     queryParams.append('userId', userId);
//   }
//   queryParams.append('_limit', limit.toString());
//   queryParams.append('_start', offset.toString());

//   if (title) queryParams.append('title', title);

//   if (excerpt) queryParams.append('excerpt', excerpt);

//   const baseUrl = 'http://localhost:3001/posts';
//   const url = `${baseUrl}?${queryParams.toString()}`;

//   const response = await axios.get(url);

//   // Get total count for pagination info
//   const totalResponse = await axios.get(
//     userId ? `${baseUrl}?userId=${userId}` : baseUrl
//   );
//   const total = Array.isArray(totalResponse.data)
//     ? totalResponse.data.length
//     : 0;
//   const hasMore = offset + response.data.length < total;

//   return NextResponse.json({
//     message: 'Blog Fetched Successfully',
//     data: response.data,
//     status: 200,
//     pagination: {
//       limit,
//       offset,
//       total,
//       hasMore,
//     },
//   });
// }

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;

  const params = {
    limit: parseInt(searchParams.get('limit') || '10', 10),
    offset: parseInt(searchParams.get('offset') || '0', 10),
    userId: searchParams.get('userId'),
    search: searchParams.get('search'),
    searchFields: searchParams.get('searchFields')?.split(',') || [],
  };

  // Build query parameters for json-server
  const queryParams = new URLSearchParams({
    _limit: params.limit.toString(),
    _start: params.offset.toString(),
  });

  if (params.userId) {
    queryParams.append('userId', params.userId);
  }

  const baseUrl = 'http://localhost:3001/posts';
  const url = `${baseUrl}?${queryParams.toString()}`;

  let response = await axios.get(url);
  // If search query exists, filter results
  if (params.search && params.searchFields.length > 0) {
    response.data = response.data.filter((post: any) => {
      return params.searchFields.some((field) => {
        const fieldValue = post[field];
        return (
          fieldValue &&
          fieldValue.toLowerCase().includes(params.search!.toLowerCase())
        );
      });
    });
  }

  console.log(response.data, 'data');

  // Get total count
  const totalResponse = await axios.get(
    params.userId ? `${baseUrl}?userId=${params.userId}` : baseUrl
  );
  const total = Array.isArray(totalResponse.data)
    ? totalResponse.data.length
    : 0;
  const hasMore = params.offset + response.data.length < total;

  return NextResponse.json({
    message: 'Blog Fetched Successfully',
    data: response.data,
    status: 200,
    pagination: {
      limit: params.limit,
      offset: params.offset,
      total,
      hasMore,
    },
  });
}
