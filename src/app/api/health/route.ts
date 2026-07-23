import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Optional: You could fetch your backend health endpoint here if you want to check both
    // const backendRes = await fetch(`${process.env.BACKEND_URL}/health`);
    // const backendHealth = await backendRes.json();

    return NextResponse.json({
      status: 'success',
      message: 'Frontend is healthy',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Health check failed' },
      { status: 500 }
    );
  }
}
