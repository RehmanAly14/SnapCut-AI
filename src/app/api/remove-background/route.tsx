import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000); // 25s timeout

    const response = await fetch(
      process.env.NEXT_PUBLIC_N8N_REMOVE_BG_WEBHOOK!,
      {
        method: "POST",
        headers: {
          Authorization: req.headers.get("authorization") || "",
        },
        body: formData,
        signal: controller.signal,
      }
    );

    clearTimeout(timeout);

    let data: any = {};

    try {
      data = await response.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid response from processing server" },
        { status: 502 }
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        { message: data.message || "Background processing failed" },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error: any) {
    if (error.name === "AbortError") {
      return NextResponse.json(
        { message: "Processing timeout. Please try again." },
        { status: 504 }
      );
    }

    console.error("API route error:", error);

    return NextResponse.json(
      { message: "Server error. Please try again." },
      { status: 500 }
    );
  }
}