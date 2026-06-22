import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { 
      nom, prenom, entreprise, email, telephone, secteur, 
      message, besoins, normes, taille, urgence, decisionnaire 
    } = body;

    // Basic validation
    if (!nom || !prenom || !email || !entreprise || !telephone || !secteur) {
      return NextResponse.json({ error: "Champs obligatoires manquants." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const besoinsText = Array.isArray(besoins) && besoins.length > 0
      ? besoins.join(", ")
      : "Non précisé";

    const normesText = Array.isArray(normes) && normes.length > 0
      ? normes.join(", ")
      : "Non précisé";

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Segoe UI', sans-serif; color: #0F172A; background: #f8fafc; margin: 0; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .header { background: #0F172A; padding: 32px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 22px; }
    .header span { color: #f39200; }
    .badge { display: inline-block; background: #f39200; color: white; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 4px 12px; border-radius: 20px; margin-top: 10px; }
    .body { padding: 32px; }
    .row { display: flex; margin-bottom: 16px; }
    .label { color: #64748b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; min-width: 140px; padding-top: 2px; }
    .value { color: #0F172A; font-size: 15px; font-weight: 500; flex: 1; }
    .divider { height: 1px; background: #f1f5f9; margin: 20px 0; }
    .message-box { background: #f8fafc; border-left: 3px solid #f39200; padding: 16px; border-radius: 0 8px 8px 0; font-size: 14px; line-height: 1.6; }
    .tag { display: inline-block; background: #fff7ed; border: 1px solid #fed7aa; color: #9a3412; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; margin: 2px; }
    .footer { background: #f8fafc; padding: 20px 32px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🌿 <span>Quali-Expert</span></h1>
      <div class="badge">Nouvelle demande de diagnostic</div>
    </div>
    <div class="body">
      <div class="row">
        <div class="label">Nom complet</div>
        <div class="value">${prenom} ${nom}</div>
      </div>
      <div class="row">
        <div class="label">Entreprise</div>
        <div class="value">${entreprise} (${taille || "Taille non précisée"})</div>
      </div>
      <div class="divider"></div>
      <div class="row">
        <div class="label">Email</div>
        <div class="value"><a href="mailto:${email}" style="color:#f39200">${email}</a></div>
      </div>
      <div class="row">
        <div class="label">Téléphone</div>
        <div class="value"><a href="tel:${telephone}" style="color:#f39200">${telephone}</a></div>
      </div>
      <div class="divider"></div>
      <div class="row">
        <div class="label">Secteur</div>
        <div class="value">${secteur}</div>
      </div>
      <div class="row">
        <div class="label">Urgence</div>
        <div class="value"><strong>${urgence || "Non précisée"}</strong></div>
      </div>
      <div class="row">
        <div class="label">Décideur</div>
        <div class="value">${decisionnaire ? "Oui (Décideur final)" : "Non / Autre"}</div>
      </div>
      <div class="divider"></div>
      <div class="row">
        <div class="label">Besoins</div>
        <div class="value">${besoinsText.split(", ").map((b: string) => `<span class="tag">${b}</span>`).join("")}</div>
      </div>
      <div class="row">
        <div class="label">Normes ISO</div>
        <div class="value">${normesText.split(", ").map((n: string) => `<span class="tag">${n}</span>`).join("")}</div>
      </div>
      ${message ? `
      <div class="divider"></div>
      <div style="margin-bottom:8px;font-size:12px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:0.5px">Message</div>
      <div class="message-box">${message.replace(/\n/g, "<br>")}</div>
      ` : ""}
    </div>
    <div class="footer">
      Quali-Expert — Conseil ISO & Management de la Qualité<br>
      Casablanca, Maroc • contact@quali-expert.ma
    </div>
  </div>
</body>
</html>
    `;

    await transporter.sendMail({
      from: `"Quali-Expert Website" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_TO || process.env.SMTP_USER,
      replyTo: email,
      subject: `🌿 [Diagnostic] ${prenom} ${nom} — ${entreprise} (${urgence})`,
      html: htmlContent,
    });

    // Auto-reply to the client
    await transporter.sendMail({
      from: `"Quali-Expert" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Votre demande de diagnostic a bien été reçue — Quali-Expert",
      html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><style>
  body { font-family: 'Segoe UI', sans-serif; color: #0F172A; background: #f8fafc; margin: 0; padding: 20px; }
  .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; }
  .header { background: #0F172A; padding: 32px; text-align: center; }
  .header h1 { color: white; margin: 0; font-size: 22px; }
  .header span { color: #f39200; }
  .body { padding: 32px; line-height: 1.7; font-size: 15px; }
  .cta { display: inline-block; background: #f39200; color: white; padding: 14px 28px; border-radius: 50px; font-weight: 700; text-decoration: none; margin: 20px 0; }
  .footer { background: #f8fafc; padding: 20px 32px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; }
</style></head>
<body>
  <div class="container">
    <div class="header"><h1>🌿 <span>Quali-Expert</span></h1></div>
    <div class="body">
      <p>Bonjour <strong>${prenom}</strong>,</p>
      <p>Merci pour votre demande de diagnostic. Nous avons bien reçu votre dossier et notre équipe l'analyse actuellement.</p>
      <p>Un expert Quali-Expert vous contactera <strong>sous 24 heures ouvrées</strong> pour planifier votre session de diagnostic gratuit.</p>
      <p>À très bientôt,<br><strong>L'équipe Quali-Expert</strong></p>
    </div>
    <div class="footer">Quali-Expert — Conseil ISO & Management de la Qualité · Casablanca, Maroc</div>
  </div>
</body>
</html>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Erreur serveur. Veuillez réessayer." }, { status: 500 });
  }
}
