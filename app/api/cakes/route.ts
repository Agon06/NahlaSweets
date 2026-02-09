import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

type CakeInput = {
  name?: string;
  description?: string;
  price?: string;
  category?: string;
  imageUrl?: string;
};

const FALLBACK_CAKES = [
  {
    name: "Velvet Klasike",
    description: "Krem i butë dhe teksturë e lehtë, perfekte për çdo ditë.",
    price: "20-25€",
    category: "Klasike",
    imageUrl: "",
  },
  {
    name: "Fruta të Stinës",
    description: "Fruta të freskëta me kremin tonë artizanal.",
    price: "28-35€",
    category: "Frutore",
    imageUrl: "",
  },
  {
    name: "Çokollatë Intensive",
    description: "Shtresa të pasura me çokollatë belge.",
    price: "30-40€",
    category: "Çokollatë",
    imageUrl: "",
  },
];

export async function GET() {
  const db = await getDb();

  if (!db) {
    return NextResponse.json({ items: FALLBACK_CAKES });
  }

  const items = await db
    .collection("cakes")
    .find({})
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const db = await getDb();

  if (!db) {
    return NextResponse.json(
      { error: "MONGODB_URI nuk eshte i konfiguruar." },
      { status: 501 }
    );
  }

  const body = (await request.json()) as CakeInput;
  const name = body.name?.trim();
  const description = body.description?.trim();

  if (!name || !description) {
    return NextResponse.json(
      { error: "Emri dhe pershkrimi jane te detyrueshme." },
      { status: 400 }
    );
  }

  const doc = {
    name,
    description,
    price: body.price?.trim() ?? "",
    category: body.category?.trim() ?? "",
    imageUrl: body.imageUrl?.trim() ?? "",
    createdAt: new Date(),
  };

  await db.collection("cakes").insertOne(doc);

  return NextResponse.json({ ok: true, item: doc }, { status: 201 });
}
