import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  console.log("Mood received:", body.mood);

  return NextResponse.json({ success: true });
}
