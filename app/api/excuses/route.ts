import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const excuses = await prisma.excuse.findMany();
    return new Response(JSON.stringify(excuses), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching excuses:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch excuses" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(req: Request) {
  try {
    const { title, text } = await req.json();

    if (!title || !text) {
      return new Response(
        JSON.stringify({ error: "Title and text are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const newExcuse = await prisma.excuse.create({
      data: { title, text },
    });

    return new Response(JSON.stringify(newExcuse), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error creating excuse:", error);
    return new Response(JSON.stringify({ error: "Failed to create excuse" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
