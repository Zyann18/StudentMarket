import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { DEMO_USERS } from "@/data/users";

const loginSchema = z.object({
  username: z.string().trim().min(1),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Please enter both username and password." },
        { status: 400 }
      );
    }

    const demoMode = (process.env.DEMO_MODE ?? "true").toLowerCase() === "true";
    const inputUser = parsed.data.username.trim().toLowerCase();
    const inputPass = parsed.data.password;

    const accounts = [
      {
        role: "buyer" as const,
        username: (process.env.DEMO_BUYER_USERNAME ?? "").trim().toLowerCase(),
        password: process.env.DEMO_BUYER_PASSWORD ?? "",
      },
      {
        role: "seller" as const,
        username: (process.env.DEMO_SELLER_USERNAME ?? "").trim().toLowerCase(),
        password: process.env.DEMO_SELLER_PASSWORD ?? "",
      },
      {
        role: "admin" as const,
        username: (process.env.DEMO_ADMIN_USERNAME ?? "").trim().toLowerCase(),
        password: process.env.DEMO_ADMIN_PASSWORD ?? "",
      },
    ];

    const match = accounts.find(
      (acc) =>
        acc.username.length > 0 &&
        acc.password.length > 0 &&
        acc.username === inputUser &&
        acc.password === inputPass
    );

    if (!match) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Invalid demo credentials. Check the demo account shortcuts or .env.local.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json({
      ok: true,
      demoMode,
      role: match.role,
      user: DEMO_USERS[match.role],
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process login request." },
      { status: 400 }
    );
  }
}

export async function GET() {
  const demoMode = (process.env.DEMO_MODE ?? "true").toLowerCase() === "true";
  return NextResponse.json({
    demoMode,
    accounts: [
      {
        role: "buyer",
        label: "Buyer",
        email: process.env.DEMO_BUYER_USERNAME ?? "buyer@studentmarket.local",
      },
      {
        role: "seller",
        label: "Seller",
        email: process.env.DEMO_SELLER_USERNAME ?? "seller@studentmarket.local",
      },
      {
        role: "admin",
        label: "Admin",
        email: process.env.DEMO_ADMIN_USERNAME ?? "admin@studentmarket.local",
      },
    ],
  });
}
