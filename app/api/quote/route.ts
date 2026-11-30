import { z } from "zod";

const quoteSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(254),
  service: z.enum([
    "Carports",
    "Cantilever Carports",
    "Freestyle Membrane Structures",
    "Blinds",
    "Pool Covers",
    "Chicken Houses",
    "Sheds",
    "Tents & Enclosed Structures",
    "Special Systems",
  ]),
  location: z.string().trim().min(2).max(150),
  description: z.string().trim().min(10).max(3000),
});

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "Please submit the quote form using the provided fields." }, { status: 400 });
  }

  const image = formData.get("image");
  if (image && !(image instanceof File)) {
    return Response.json({ error: "The project image upload is invalid." }, { status: 400 });
  }
  if (image instanceof File && image.size > 0) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(image.type)) {
      return Response.json({ error: "Please upload a JPEG, PNG or WebP project image." }, { status: 400 });
    }
    if (image.size > 5 * 1024 * 1024) {
      return Response.json({ error: "Project images must be 5 MB or smaller." }, { status: 400 });
    }
  }

  const parsed = quoteSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    service: formData.get("service"),
    location: formData.get("location"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message || "Please check your project details." },
      { status: 400 },
    );
  }

  const { name, phone, email, service, location, description } = parsed.data;
  const attachment = image instanceof File && image.size > 0
    ? { filename: image.name, content: Buffer.from(await image.arrayBuffer()).toString("base64") }
    : undefined;

  if (process.env.RESEND_API_KEY && process.env.QUOTE_TO_EMAIL) {
    let response: Response;
    try {
      response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.QUOTE_FROM_EMAIL || "Car Park Shading <onboarding@resend.dev>",
          to: [process.env.QUOTE_TO_EMAIL],
          reply_to: email,
          subject: `New quote request: ${service} — ${location}`,
          text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\nLocation: ${location}\n\n${description}`,
          ...(attachment ? { attachments: [attachment] } : {}),
        }),
      });
    } catch {
      return Response.json({ error: "The email service is unreachable. Please call or WhatsApp us." }, { status: 502 });
    }
    if (!response.ok) return Response.json({ error: "The email service could not accept this request. Please call or WhatsApp us." }, { status: 502 });
  } else if (process.env.QUOTE_WEBHOOK_URL) {
    let response: Response;
    try {
      response = await fetch(process.env.QUOTE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, service, location, description, attachment }),
      });
    } catch {
      return Response.json({ error: "The quotation service is unreachable. Please call or WhatsApp us." }, { status: 502 });
    }
    if (!response.ok) return Response.json({ error: "The quotation service is unavailable. Please call or WhatsApp us." }, { status: 502 });
  } else {
    return Response.json({ error: "Quote delivery is not configured. Please call or WhatsApp us directly." }, { status: 503 });
  }

  return Response.json({ success: true });
}
