import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { KIDS_POETRY } from '@/data/kids';

export function KidsPoetryPage() {
  return (
    <AppShell
      surface="rainbow-planet"
      showBottomNav={false}
      customHeader={
        <ContextualHeader
          title="Children's Poetry"
          backTo="/rainbow-planet/kids-zone"
          backLabel="Back to Kids Zone"
          variant="rainbow-planet"
          centered
        />
      }
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-xl">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Rainbow poems and nature rhymes written by students during Jim Valley&apos;s school workshops.
        </p>

        <div className="flex flex-col gap-md">
          {KIDS_POETRY.map((poem) => (
            <article key={poem.id} className={`rounded-xl p-xl flex flex-col gap-md ${poem.tintClass}`}>
              <div>
                <h2 className="font-playful text-playful-md">{poem.title}</h2>
                <p className="font-label text-label-sm opacity-80">
                  {poem.author}
                  {poem.school ? ` • ${poem.school}` : ''}
                </p>
              </div>
              <div className="flex flex-col gap-xs font-body text-body-md">
                {poem.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </main>
    </AppShell>
  );
}
