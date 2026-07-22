import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
const schema = z.string().email().max(254);
export async function POST(request: Request) {
  const form = await request.formData();
  const parsed = schema.safeParse(form.get("email"));
  if (!parsed.success)
    return NextResponse.json(
      { error: "Valid email required" },
      { status: 400 },
    );
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = await createClient();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .upsert({ email: parsed.data }, { onConflict: "email" });
    if (error)
      return NextResponse.json(
        { error: "Subscription unavailable" },
        { status: 500 },
      );
  }
  return NextResponse.redirect(new URL("/?subscribed=true", request.url), 303);
}
