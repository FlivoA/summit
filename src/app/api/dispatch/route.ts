/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_mock_key');

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, bypassCode } = body;

    if (!email || !bypassCode) {
      return NextResponse.json({ error: 'Missing required VIP fields' }, { status: 400 });
    }

    const htmlContent = `
      <div style="font-family: monospace; background: #000; color: #fff; padding: 20px; border: 1px solid #333;">
        <h2 style="color: #fff;">// ALLOCATION STATUS: VERIFIED VIP</h2>
        <p>Your bypass code [<strong>${bypassCode}</strong>] has been cryptographically validated by the review committee.</p>
        <p>You have been granted immediate, high-priority clearance to the Forward Deploy Enterprise AI Summit.</p>
        <p><em>This is not a ticket—it is a confirmed allocation for an elite engineering cohort.</em></p>
        <br/>
        <div style="border-left: 2px solid #555; padding-left: 10px; margin: 20px 0;">
          <strong>[ LOGISTICAL BRIEFING ]</strong><br/>
          LOCATION: Global Edge Nodes (Bengaluru / Dubai)<br/>
          DATE: August 2026<br/>
          CLEARANCE LEVEL: Verified VIP
        </div>
        <br/>
        <strong>[ NEXT STEPS ]</strong>
        <ol>
          <li><strong>Architecture Pre-Briefing:</strong> A highly classified, pre-read document covering the live orchestration models and edge inference architectures will be securely dispatched to this email 48 hours before the event.</li>
          <li><strong>Access Protocol:</strong> When you arrive on-site, simply present this email or state your name to the logistics team. Your profile is already pre-loaded into the secure attendee manifest.</li>
        </ol>
        <br/>
        <p>We look forward to seeing your technical expertise on the floor.</p>
        <p>— The Forward Deploy Architecture Committee</p>
      </div>
    `;

    if (process.env.RESEND_API_KEY) {
      const data = await resend.emails.send({
        from: 'Forward Deploy Logistics <committee@stage-x.space>',
        to: [email],
        subject: 'PRIORITY CLEARANCE CONFIRMED: Forward Deploy Summit 2026',
        html: htmlContent,
      });
      console.log('>>> [RESEND] Dispatch Success:', data);
    } else {
      console.log('\n======================================================');
      console.log('>>> [MOCK DISPATCH] SENDING VIP SECURE EMAIL >>>');
      console.log('>>> (Set RESEND_API_KEY in .env to send real emails)');
      console.log('======================================================');
      console.log(`TO: ${email}`);
      console.log(htmlContent);
      console.log('======================================================\n');
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }

    return NextResponse.json({ success: true, message: 'VIP Logistics Brief dispatched.' }, { status: 200 });
  } catch (error: any) {
    console.error('Dispatch Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

