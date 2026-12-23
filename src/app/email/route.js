import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({
        apiKeyPresent: Boolean(process.env.RESEND_API_KEY),
        toEmailPresent: Boolean(process.env.CONTACT_TO_EMAIL),
        fromEmailPresent: Boolean(process.env.CONTACT_FROM_EMAIL),
        environment: process.env.NODE_ENV,
    });
}