import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { GuestPrograms } from '@/components/dashboard/GuestPrograms'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  // A guest still gets a dashboard: their programs are tied to the localStorage
  // guest token and fetched client-side (service role) rather than by user_id.
  if (!user) return <GuestPrograms />

  const { data: programs } = await supabase
    .from('programs')
    .select('id, title, region, goal, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-semibold dark:text-white text-clinical-muted">Your Programs</h1>
        <Link href="/" className="text-xs dark:text-emd-accent text-clinical-accent">+ New Program</Link>
      </div>
      {!programs?.length ? (
        <div className="text-center py-16 dark:text-emd-muted text-clinical-muted">
          <p className="text-sm">No programs yet.</p>
          <Link href="/" className="text-xs dark:text-emd-accent text-clinical-accent mt-2 inline-block">Start by selecting an area on the body →</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {programs.map(p => (
            <Link key={p.id} href={`/program/${p.id}`} className="flex items-center justify-between p-4 rounded-xl border transition-colors dark:bg-emd-surface dark:border-emd-accent/15 dark:hover:border-emd-accent bg-clinical-surface border-clinical-border hover:border-clinical-accent">
              <div>
                <p className="text-sm font-medium dark:text-white text-clinical-muted">{p.title}</p>
                <p className="text-[10px] mt-0.5 dark:text-emd-muted text-clinical-muted/70">{p.region.replace(/_/g, ' ')} · {p.goal.replace(/_/g, ' ')} · {new Date(p.created_at).toLocaleDateString()}</p>
              </div>
              <span className="text-xs dark:text-emd-accent text-clinical-accent">→</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
