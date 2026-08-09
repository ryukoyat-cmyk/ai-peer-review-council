import { NextResponse } from 'next/server';
import { listModels } from '../../../lib/providers';
export const dynamic = 'force-dynamic';
export async function GET() {
  return NextResponse.json(await listModels(), {headers:{'Cache-Control':'no-store'}});
}
