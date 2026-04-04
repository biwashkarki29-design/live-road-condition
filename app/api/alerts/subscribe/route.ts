import { NextRequest, NextResponse } from 'next/server';

interface SubscriptionRequest {
  highway: string;
  contact: string;
  method: 'email' | 'sms';
}

// In a real application, you would store this in a database
let subscriptions: SubscriptionRequest[] = [];

export async function POST(request: NextRequest) {
  try {
    const body: SubscriptionRequest = await request.json();

    // Basic validation
    if (!body.highway || !body.contact || !body.method) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!['email', 'sms'].includes(body.method)) {
      return NextResponse.json(
        { error: 'Invalid subscription method' },
        { status: 400 }
      );
    }

    // Validate email format
    if (body.method === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(body.contact)) {
        return NextResponse.json(
          { error: 'Invalid email format' },
          { status: 400 }
        );
      }
    }

    // Validate phone format (basic)
    if (body.method === 'sms') {
      const phoneRegex = /^\+?[0-9\s\-\(\)]{10,}$/;
      if (!phoneRegex.test(body.contact)) {
        return NextResponse.json(
          { error: 'Invalid phone number format' },
          { status: 400 }
        );
      }
    }

    // Check if already subscribed
    const existingSubscription = subscriptions.find(
      sub => sub.highway === body.highway && sub.contact === body.contact
    );

    if (existingSubscription) {
      return NextResponse.json(
        { error: 'Already subscribed to this highway' },
        { status: 409 }
      );
    }

    // Add subscription
    subscriptions.push(body);

    // In a real application, you would:
    // 1. Save to database
    // 2. Send confirmation email/SMS
    // 3. Set up notification triggers

    return NextResponse.json({
      success: true,
      message: `Successfully subscribed to ${body.highway} alerts via ${body.method}`,
      subscription: {
        highway: body.highway,
        method: body.method,
        contact: body.method === 'email' ? body.contact : 'Phone number registered'
      }
    });

  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return subscription count for debugging (in production, this would be protected)
  return NextResponse.json({
    totalSubscriptions: subscriptions.length,
    subscriptions: subscriptions.map(sub => ({
      highway: sub.highway,
      method: sub.method,
      contact: sub.method === 'email' ? sub.contact : 'Phone registered'
    }))
  });
}