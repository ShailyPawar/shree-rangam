import { NextRequest, NextResponse } from "next/server";
import { addEnquiry, getEnquiries } from "@/lib/store";
import { Enquiry } from "@/lib/types";

const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || "shreerangam2026";

function isAuthorized(req: NextRequest): boolean {
  const pass = req.headers.get("x-admin-passcode");
  return pass === ADMIN_PASSCODE;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await getEnquiries();
  return NextResponse.json({ enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Spam protection 1: Honeypot field must be empty
    if (body._hp && String(body._hp).trim() !== "") {
      return NextResponse.json({ error: "Spam detected" }, { status: 400 });
    }

    // Spam protection 2: Minimum time-to-submit check (if provided)
    if (typeof body._ts === "number" && Date.now() - body._ts < 1200) {
      return NextResponse.json(
        { error: "Submission too fast. Please try again." },
        { status: 429 }
      );
    }

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const projectInterest = String(body.projectInterest || "General").trim();
    const message = String(body.message || "").trim();
    const type = (body.type || "General") as Enquiry["type"];
    const visitDate = body.visitDate ? String(body.visitDate).trim() : undefined;
    const visitTime = body.visitTime ? String(body.visitTime).trim() : undefined;

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid full name." },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const newEnquiry: Enquiry = {
      id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      name,
      phone,
      email,
      projectInterest,
      message,
      visitDate,
      visitTime,
      createdAt: new Date().toISOString(),
    };

    await addEnquiry(newEnquiry);

    // Optional SMTP / Webhook forwarding hook placeholder:
    // Configure process.env.ENQUIRY_WEBHOOK_URL or SMTP credentials in production
    // to forward `newEnquiry` to [EMAIL].

    return NextResponse.json({ success: true, enquiry: newEnquiry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
