import SectionShell from '@/components/ui/section-shell'

type SketchItem = {
  src: string
  caption: string
}

const ITEMS: SketchItem[] = [
  { src: '/sketches/car-1.png', caption: 'Sketch 01' },
  { src: '/sketches/car-2.png', caption: 'Sketch 02' },
  { src: '/sketches/car-3.png', caption: 'Sketch 03' }
]

export default function SketchGallery() {
  return (
    <SectionShell id="gallery" eyebrow="Sketches" title="Off the clock">
      <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item) => (
          <figure key={item.src} className="group relative bg-[var(--page)] p-6">
            <div className="aspect-[4/3] overflow-hidden bg-[var(--page)]">
              <img
                src={item.src}
                alt={item.caption}
                className="h-full w-full object-contain grayscale mix-blend-multiply transition duration-500 group-hover:scale-105"
              />
            </div>
            <figcaption className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionShell>
  )
}