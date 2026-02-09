import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

type ContactInput = {
  name?: string;
  phone?: string;
  message?: string;
  imageUrl?: string;
};

export async function POST(request: Request) {
  const db = await getDb();

  if (!db) {
    return NextResponse.json(
      { error: "MONGODB_URI nuk eshte i konfiguruar." },
      { status: 501 }
    );
  }

  const body = (await request.json()) as ContactInput;
  const name = body.name?.trim();
  const phone = body.phone?.trim();
  const message = body.message?.trim();

  if (!name || !phone || !message) {
    return NextResponse.json(
      { error: "Emri, numri dhe mesazhi jane te detyrueshme." },
      { status: 400 }
    );
  }

  const doc = {
    name,
    phone,
    message,
    imageUrl: body.imageUrl?.trim() ?? "",
    createdAt: new Date(),
  };

  await db.collection("messages").insertOne(doc);

  return NextResponse.json({ ok: true }, { status: 201 });
}
