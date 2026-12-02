import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { KIDS_ART_GALLERY } from '@/data/kids';

export function KidsArtGalleryPage() {
  return (
    <AppShell
      surface="rainbow-planet"
      showBottomNav={false}
      customHeader={
        <ContextualHeader
          title="Children's Art Gallery"
          backTo="/rainbow-planet/kids-zone"
          backLabel="Back to Kids Zone"
          variant="rainbow-planet"
          centered
        />
      }
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-xl">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Curated student artwork inspired by Rainbow Planet school assemblies and residencies.
        </p>

        <div className="flex flex-col gap-lg">
          {KIDS_ART_GALLERY.map((item) => (
            <article
              key={item.id}
              className="bg-rp-warm-white rounded-xl border border-lavender-border overflow-hidden"
            >
              <div className="w-full aspect-video bg-soft-lavender">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-lg flex flex-col gap-xs">
                <h2 className="font-playful text-playful-md text-rainbow-purple">{item.title}</h2>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  {item.artist} • {item.school}
                </p>
                <p className="font-body text-body-sm text-deep-charcoal">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </AppShell>
  );
}
