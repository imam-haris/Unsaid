import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { problems } = body;
    // problems is expected to be an array of { problemId, title, severity }

    if (!problems || !Array.isArray(problems) || problems.length === 0) {
      return NextResponse.json({ error: "At least one problem must be selected." }, { status: 400 });
    }

    const userId = session.user.id;

    // We can use an upsert or transaction to update/insert the problem severities
    const operations = problems.map((problem) => {
      return prisma.problemSeverity.upsert({
        where: {
          userId_problemId: {
            userId,
            problemId: problem.problemId,
          },
        },
        update: {
          severity: problem.severity,
          title: problem.title,
          userName: session.user.name || null,
        },
        create: {
          userId,
          problemId: problem.problemId,
          severity: problem.severity,
          title: problem.title,
          userName: session.user.name || null,
        },
      });
    });

    await prisma.$transaction(operations);

    return NextResponse.json({ message: "Problem severities saved successfully" });
  } catch (error) {
    console.error("Error saving problem severities:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const problems = await prisma.problemSeverity.findMany({
      where: { userId: session.user.id },
      orderBy: { severity: 'desc' }, // Show most severe first
      take: 5
    });

    return NextResponse.json({ problems });
  } catch (error) {
    console.error("Error fetching problem severities:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
