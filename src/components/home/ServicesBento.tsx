import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { featuredServices, requestUrl } from '@/data/services'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'

const spans = ['lg:col-span-5', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-5', 'lg:col-span-6', 'lg:col-span-6']

export function ServicesBento() {
  return (
    <section className="section relative overflow-hidden">
      <div className="aurora" />
      <div className="shell relative">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="display-lg max-w-2xl">A song for every reason to celebrate</h2>
          <Link to="/services" className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-display text-champagne">See all services <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Link>
        </Reveal>
        {/* Swipeable row on phones, mosaic on larger screens */}
        <ul className="no-scrollbar mt-7 flex snap-x sm:mt-12 snap-mandatory gap-4 overflow-x-auto overflow-y-hidden max-sm:-mx-5 max-sm:scroll-px-5 max-sm:px-5 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-12">
          {featuredServices.map((service, i) => (
            <Reveal as="li" key={service.id} index={i % 3} className={`w-[80vw] shrink-0 snap-start sm:w-auto ${spans[i]}`}>
              <Link to={requestUrl(service)} className="group relative flex h-80 flex-col sm:h-96 justify-end overflow-hidden rounded-card border border-line p-6 transition duration-500 hover:border-orchid hover:shadow-glow lg:h-[25rem]">
                <Photo name={service.image} alt={service.alt} focus={service.focus} className="absolute inset-0" imgClassName="transition-transform duration-700 group-hover:scale-107" />
                <span className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 via-45% to-transparent" />
                <span className="absolute inset-0 bg-linear-to-t from-violet/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="relative">
                  <h3 className="text-2xl font-medium">{service.title}</h3>
                  <span className="mt-2 block text-ivory/85">{service.short}</span>
                  <span className="mt-5 inline-flex items-center gap-2 font-display font-medium text-champagne">Create This Song <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
