import { NextResponse } from 'next/server'
import modulesData from '@/data/modules.json'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const module = modulesData.find((m: any) => m.id === params.id)
  
  if (!module) {
    return NextResponse.json(
      { error: 'Module not found' },
      { status: 404 }
    )
  }
  
  return NextResponse.json(module)
}
