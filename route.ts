import { NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { siteConfig } from "@/server/db/schema";
import { auth } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";

export async function GET() {
  try {
    const data = await db.select().from(siteConfig);
    const config: Record<string, string> = {};
    data.forEach((item: { key: string; value: string }) => {
      config[item.key] = item.value;
    });
    return NextResponse.json(config);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch config" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json(); // Array of { key: string, value: string }
    
    for (const item of body) {
      const existing = await db.query.siteConfig.findFirst({
        where: eq(siteConfig.key, item.key),
      });

      if (existing) {
        await db.update(siteConfig)
          .set({ value: item.value })
          .where(eq(siteConfig.key, item.key));
      } else {
        await db.insert(siteConfig).values({
          id: nanoid(),
          key: item.key,
          value: item.value,
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update config" }, { status: 500 });
  }
}
