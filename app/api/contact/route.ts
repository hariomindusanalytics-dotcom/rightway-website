import { contactSchema } from "@/lib/forms";
import { sendLeadMail } from "@/lib/email";

export async function POST(req: Request) {
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, error: "Please check the highlighted fields." }, { status: 400 });

  const d = parsed.data;
  if (d.website) return Response.json({ ok: true }); // honeypot hit: pretend success

  try {
    await sendLeadMail({
      subject: `New enquiry — ${d.interest} — ${d.name}`,
      rows: [
        ["Name", d.name],
        ["Company", d.company ?? ""],
        ["Phone", d.phone],
        ["Email", d.email],
        ["Interested in", d.interest],
        ["Message", d.message],
      ],
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("contact mail failed", err);
    return Response.json({ ok: false, error: "We couldn't send your message right now. Please call or WhatsApp us." }, { status: 502 });
  }
}
