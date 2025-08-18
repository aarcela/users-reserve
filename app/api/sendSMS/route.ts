import { NextResponse } from "next/server";
import twilio from "twilio";

export async function POST(request: Request) {
  const { phone, message } = await request.json();

  const accountSid = process.env.NEXT_PUBLIC_TWILIO_ACCOUNT_SID!;
  const authToken = process.env.NEXT_PUBLIC_TWILIO_AUTH_TOKEN!;
  const fromPhone = process.env.NEXT_PUBLIC_TWILIO_PHONE_NUMBER!;

  console.log("TWILIO_ACCOUNT_SID:", accountSid);
  console.log("TWILIO_AUTH_TOKEN:", authToken);
  console.log("TWILIO_PHONE_NUMBER:", fromPhone);
  const client = twilio(accountSid, authToken);

  try {
    await client.messages.create({
      body: message,
      from: fromPhone,
      to: phone,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    const errorMessage =
      typeof error === "object" && error !== null && "message" in error
        ? (error as { message?: string }).message
        : String(error);
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 },
    );
  }
}
