import axios from 'axios';
import { NextResponse } from 'next/server';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const body = await req.json();

  try {
    const response = await axios.patch(
      `http://localhost:3001/posts/${id}`,
      body
    );

    return NextResponse.json({
      message: `Updated blog with id ${id}`,
      data: response.data,
      status: 200,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: 'Failed to update blog',
        details: error?.response?.data,
      },
      { status: error?.response?.status || 500 }
    );
  }
}

export async function GET(
  req: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  const { id } = await context.params;
  try {
    const response = await axios.get(`http://localhost:3001/posts/${id}`);

    return NextResponse.json({
      message: `Blog with id ${id} fetched`,
      data: response.data,
      status: 200,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: 'Failed to update blog',
        details: error?.response?.data,
      },
      { status: error?.response?.status || 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  const { id } = await context.params;

  try {
    const response = await axios.delete(`http://localhost:3001/posts/${id}`);

    return NextResponse.json({
      message: `Deleted blog with id ${id}`,
      data: response.data,
      status: 200,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: 'Failed to update blog',
        details: error?.response?.data,
      },
      { status: error?.response?.status || 500 }
    );
  }
}
