import axios from 'axios';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function POST(req: Request) {
  const frontend_data = await req.json();

  const response = await axios.get(
    `http://localhost:3001/users?username=${frontend_data.username}&email=${frontend_data.email}`
  );

  if (response?.data?.length > 0) {
    const matchedCondition =
      response?.data?.[0]?.username === frontend_data.username &&
      response?.data?.[0]?.email === frontend_data.email &&
      response?.data?.[0]?.password === frontend_data.password;

    if (matchedCondition) {
      const token_payload = {
        username: frontend_data.username,
        email: frontend_data.email,
      };
      const token = jwt.sign(token_payload, 'secret');

      return NextResponse.json({
        message: 'User  successfully',
        data: response.data,
        token,
        status: 200,
      });
    }
  }

  return NextResponse.json({
    message: 'Provided user was not found!!!',
    status: 400,
  });
}
