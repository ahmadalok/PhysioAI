import { NextRequest, NextResponse } from 'next/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'

// Lists the programs a guest generated, keyed by the unguessable guest token the
// browser holds in localStorage. Guest programs have user_id null, so anon RLS
// can't see them; we read them with the service role and filter by the token,
// the same access model the /program/[id] page already uses (the UUID is the
// key). The token comes in the POST body, never a query string.

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function POST(request: NextRequest) {
  let guestToken: unknown
  try {
    ({ guest_token: guestToken } = await request.json())
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (typeof guestToken !== 'string' || !UUID_RE.test(guestToken)) {
    return NextResponse.json({ programs: [] })
  }

  const serviceClient = createServiceClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data, error } = await serviceClient
    .from('programs')
    .select('id, title, region, goal, created_at')
    .eq('guest_token', guestToken)
    .is('user_id', null)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[my-programs] query failed:', JSON.stringify(error))
    return NextResponse.json({ error: 'Failed to load programs' }, { status: 500 })
  }

  return NextResponse.json({ programs: data ?? [] })
}
