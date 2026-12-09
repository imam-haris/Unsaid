import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const feedbacks = await prisma.anonymousFeedback.findMany({
      orderBy: { createdAt: 'desc' },
    });

    console.log(`Found ${feedbacks.length} feedbacks`);
    return NextResponse.json({ feedbacks });
  } catch (error) {
    console.error("Admin feedback fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
