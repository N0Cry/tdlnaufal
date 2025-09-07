import { 
  gettodolistnaufal, 
  createtodolistnaufal, 
  updatetodolistnaufal, 
  deletetodolistnaufal 
} from '@/app/supabase/supabase-query'
import { NextResponse } from 'next/server'

// READ ALL
export async function GET() {
  const { data, error } = await gettodolistnaufal()
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json(data)
}

// CREATE
export async function POST(req) {
  const body = await req.json()
  const { data, error } = await createtodolistnaufal(body)
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json(data)
}

// UPDATE
export async function PUT(req) {
  const body = await req.json()
  const { id, ...rest } = body
  const { data, error } = await updatetodolistnaufal(id, rest)
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json(data)
}

// DELETE
export async function DELETE(req) {
  const { id } = await req.json()
  const { data, error } = await deletetodolistnaufal(id)
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json(data)
}
