import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Fetch backend health endpoint to check if backend is connected
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://srishakthiskillsbackend.vercel.app/api';
    
    let backendStatus = 'disconnected';
    let backendData = null;
    
    try {
      const backendRes = await fetch(`${backendUrl}/health`, { cache: 'no-store' });
      if (backendRes.ok) {
        backendStatus = 'connected';
        backendData = await backendRes.json();
      }
    } catch (e) {
      console.error('Backend health check failed:', e);
    }

    return NextResponse.json({
      status: 'success',
      message: 'Frontend is healthy',
      backendStatus,
      backendData,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Health check failed' },
      { status: 500 }
    );
  }
}
