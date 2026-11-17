import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET(request: NextRequest) {
  await authenticate();

  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name");
  const desc = searchParams.get("desc");
  const price = searchParams.get("price");

  if (!name || !desc || price === null || price.trim() === "") {
    return NextResponse.json({ error: "Name, desc and price are required" });
  }

  const product = await db.collection("products").create({
    name,
    desc,
    price: price,
  });

  return NextResponse.json(product);
}