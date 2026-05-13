import { NextResponse } from "next/server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, message } = body;

    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",

      to: ["abishanmainali0003@gmail.com"],

      subject: "New Portfolio Contact Message",

      html: `
  <div
    style="
      background:#050816;
      padding:40px;
      font-family:Arial,sans-serif;
      color:white;
    "
  >
    <div
      style="
        max-width:700px;
        margin:auto;
        background:rgba(255,255,255,0.05);
        border:1px solid rgba(255,255,255,0.08);
        border-radius:24px;
        overflow:hidden;
      "
    >
      <!-- TOP BAR -->
      <div
        style="
          padding:24px 32px;
          background:linear-gradient(
            90deg,
            #06b6d4,
            #7c3aed
          );
        "
      >
        <h1
          style="
            margin:0;
            font-size:28px;
            font-weight:800;
            color:white;
          "
        >
          New Portfolio Inquiry
        </h1>

        <p
          style="
            margin-top:8px;
            color:rgba(255,255,255,0.8);
            font-size:14px;
          "
        >
          Someone wants to hire or collaborate with you.
        </p>
      </div>

      <!-- CONTENT -->
      <div style="padding:32px">
        <div
          style="
            margin-bottom:24px;
            padding:20px;
            background:rgba(255,255,255,0.03);
            border-radius:18px;
            border:1px solid rgba(255,255,255,0.06);
          "
        >
          <p
            style="
              margin:0 0 10px 0;
              color:#06b6d4;
              font-size:13px;
              letter-spacing:2px;
              text-transform:uppercase;
            "
          >
            Full Name
          </p>

          <h2
            style="
              margin:0;
              font-size:24px;
              color:white;
            "
          >
            ${name}
          </h2>
        </div>

        <div
          style="
            margin-bottom:24px;
            padding:20px;
            background:rgba(255,255,255,0.03);
            border-radius:18px;
            border:1px solid rgba(255,255,255,0.06);
          "
        >
          <p
            style="
              margin:0 0 10px 0;
              color:#06b6d4;
              font-size:13px;
              letter-spacing:2px;
              text-transform:uppercase;
            "
          >
            Email Address
          </p>

          <a
            href="mailto:${email}"
            style="
              color:white;
              font-size:18px;
              text-decoration:none;
            "
          >
            ${email}
          </a>
        </div>

        <div
          style="
            padding:24px;
            background:rgba(255,255,255,0.03);
            border-radius:18px;
            border:1px solid rgba(255,255,255,0.06);
          "
        >
          <p
            style="
              margin:0 0 16px 0;
              color:#06b6d4;
              font-size:13px;
              letter-spacing:2px;
              text-transform:uppercase;
            "
          >
            Project Message
          </p>

          <p
            style="
              margin:0;
              font-size:16px;
              line-height:1.8;
              color:#d1d5db;
            "
          >
            ${message}
          </p>
        </div>

        <!-- BUTTON -->
        <div style="margin-top:32px">
          <a
            href="mailto:${email}"
            style="
              display:inline-block;
              padding:16px 28px;
              background:#06b6d4;
              color:black;
              text-decoration:none;
              font-weight:700;
              border-radius:14px;
            "
          >
            Reply to ${name}
          </a>
        </div>
      </div>

      <!-- FOOTER -->
      <div
        style="
          padding:20px 32px;
          border-top:1px solid rgba(255,255,255,0.06);
          color:#94a3b8;
          font-size:13px;
        "
      >
        Portfolio Contact System • Abishan Mainali
      </div>
    </div>
  </div>
`,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      },
    );
  }
}
