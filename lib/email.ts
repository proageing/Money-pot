import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.EMAIL_FROM;

if (!apiKey) {
  throw new Error("RESEND_API_KEY is not set");
}

if (!from) {
  throw new Error("EMAIL_FROM is not set");
}

const resend = new Resend(apiKey);

export async function sendManageLink(to: string, url: string): Promise<void> {
  await resend.emails.send({
    from: from!,
    to,
    subject: "Your Money Pot management link",
    text: `Manage your pot here (this link expires in 15 minutes):\n\n${url}`,
  });
}
