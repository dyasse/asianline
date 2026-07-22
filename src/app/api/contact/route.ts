import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(2).max(160),
  message: z.string().min(10).max(4000),
});
export async function POST(request: Request) {
  const body = Object.fromEntries(await request.formData());
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Please check the form" },
      { status: 400 },
    );
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = await createClient();
    const { error } = await supabase
      .from("contact_messages")
      .insert(parsed.data);
    if (error)
      return NextResponse.json(
        { error: "Message could not be sent" },
        { status: 500 },
      );
  }
  return NextResponse.redirect(new URL("/contact?sent=true", request.url), 303);
}
