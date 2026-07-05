import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_mock_key');

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, query } = body;

    if (!name || !email || !query) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const htmlContent = `
      <div style="font-family: sans-serif; padding: 20px; color: #333;">
        <h2>New Query from Stage-X Space</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Query:</strong></p>
        <blockquote style="border-left: 4px solid #ccc; padding-left: 10px; margin-left: 0;">
          ${query.replace(/\n/g, '<br/>')}
        </blockquote>
      </div>
    `;

    if (process.env.RESEND_API_KEY) {
      const data = await resend.emails.send({
        from: 'Stage-X Contact <onboarding@resend.dev>', // resend.dev for testing without verified domain, or use verified domain
        to: ['utkarsh9149@icloud.com'],
        subject: `New Query from ${name}`,
        html: htmlContent,
      });
      console.log('>>> [RESEND] Contact Email Success:', data);
    } else {
      console.log('\n======================================================');
      console.log('>>> [MOCK DISPATCH] SENDING CONTACT EMAIL >>>');
      console.log('>>> (Set RESEND_API_KEY in .env to send real emails)');
      console.log('======================================================');
      console.log(`TO: utkarsh9149@icloud.com`);
      console.log(`FROM: ${name} <${email}>`);
      console.log(htmlContent);
      console.log('======================================================\n');
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }

    return NextResponse.json({ success: true, message: 'Query received successfully.' }, { status: 200 });
  } catch (error: any) {
    console.error('Contact API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
