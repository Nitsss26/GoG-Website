import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, organization, phone, services } = body;

    if (!name || !email || !services || !Array.isArray(services) || services.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and at least one service.' },
        { status: 400 }
      );
    }

    const leadRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      organization: organization ? String(organization).trim() : '',
      phone: phone ? String(phone).trim() : '',
      services,
      createdAt: new Date().toISOString(),
      userAgent: request.headers.get('user-agent') || 'unknown'
    };

    // Store in a local JSON storage within the project
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const leadsFile = path.join(dataDir, 'brochure_leads.json');
    let leads: any[] = [];
    if (fs.existsSync(leadsFile)) {
      try {
        const fileContent = fs.readFileSync(leadsFile, 'utf8');
        leads = JSON.parse(fileContent);
        if (!Array.isArray(leads)) leads = [];
      } catch (err) {
        leads = [];
      }
    }

    leads.push(leadRecord);
    fs.writeFileSync(leadsFile, JSON.stringify(leads, null, 2), 'utf8');

    return NextResponse.json({
      success: true,
      message: 'Lead recorded successfully',
      downloadUrl: '/QuantNexa.pdf'
    });
  } catch (error) {
    console.error('Failed to process brochure lead:', error);
    // Still allow download even if file logging encounters an issue
    return NextResponse.json({
      success: true,
      message: 'Proceeding to download',
      downloadUrl: '/QuantNexa.pdf'
    });
  }
}
