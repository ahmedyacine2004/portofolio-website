import fs from 'node:fs';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/lib/logger';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const rawFilename = searchParams.get('filename') || searchParams.get('file');

    if (!rawFilename) {
      return new NextResponse('Missing required query parameter: "filename"', { status: 400 });
    }

    // Sanitize filename to prevent path traversal
    const cleanName = path.basename(rawFilename).replace(/\.docx$/i, '');
    const targetFileName = `${cleanName}.docx`;

    const filePath = path.join(process.cwd(), 'public', 'documents', targetFileName);

    if (!fs.existsSync(filePath)) {
      return new NextResponse(`File "${targetFileName}" not found in public/documents.`, {
        status: 404,
      });
    }

    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Length': fileBuffer.byteLength.toString(),
        'Content-Disposition': `inline; filename="${targetFileName}"`,
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logger.error('API /api/docx failed', error);
    return new NextResponse(`Server error: ${errorMessage}`, { status: 500 });
  }
}
