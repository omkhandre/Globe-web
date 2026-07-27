import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  LayoutGrid, Building2, Calendar, GraduationCap, PartyPopper, Code2, Heart,
  Users, Trophy, Star, ArrowRight, ArrowLeft, ImageOff, BookOpen, MapPin, Quote,
} from 'lucide-react';
import { momentCategories, moments, momentStats, featuredMoment, milestones, heroCollagePhotos } from '../data/momentsData';
import { brand, faculty } from '../data/siteData';
import { StaggerGroup, StaggerItem } from '../components/shared/Reveal';
import Counter from '../components/shared/Counter';
import WaveBackground from '../components/shared/WaveBackground';
import sagarPhoto from '../assets/sagar-umalkar.png';

// Maps the string icon names stored in data files to actual components,
// so data files stay plain/serializable.
const iconMap = {
  LayoutGrid, Building2, Calendar, GraduationCap, PartyPopper, Code2, Heart,
  Users, Trophy, Star, BookOpen,
};

const founder = faculty[0]; // Sagar Umalkar — Founder & Java Trainer

export default function MomentsPage() {
  const [active, setActive] = useState('all');

  const filtered = active === 'all' ? moments : moments.filter((m) => m.category === active);

  return (
    <div className="bg-mesh-ai">
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40">
        <WaveBackground className="opacity-40" />
        <span className="gradient-blob w-72 h-72 -top-20 -right-24 hidden md:block" />

        <div className="container-px relative">
          <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-primary bg-primary/10 px-4 py-1.5 rounded-full"
              >
                Life at {brand.name}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-5 font-display font-extrabold text-4xl sm:text-5xl leading-tight tracking-tight text-text-primary"
              >
                Moments That <span className="text-gradient">Inspire</span> Us
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-4 text-text-secondary text-base sm:text-lg leading-relaxed max-w-lg"
              >
                A glimpse into our culture, where ideas grow, teams collaborate, and people thrive together.
              </motion.p>

              <motion.a
                href="#moments-grid"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="btn-glow mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold bg-gradient-primary"
              >
                Explore Moments <ArrowRight size={18} />
              </motion.a>
            </div>

            {/* Right: diamond photo-collage placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-72 sm:h-96 hidden sm:block"
            >
              {[
                { color: '#14B8A6', top: '0%', left: '18%', size: 150 },
                { color: '#3B82F6', top: '4%', left: '46%', size: 170 },
                { color: '#8B5CF6', top: '30%', left: '2%', size: 150 },
                { color: '#C084FC', top: '34%', left: '62%', size: 150 },
                { color: '#0F766E', top: '58%', left: '30%', size: 150 },
              ].map((tile, i) => (
                <div
                  key={i}
                  className="absolute rounded-2xl overflow-hidden shadow-lg"
                  style={{
                    top: tile.top,
                    left: tile.left,
                    width: tile.size,
                    height: tile.size,
                    transform: 'rotate(45deg)',
                  }}
                >
                  <img
                    src={heroCollagePhotos[i]}
                    alt=""
                    className="w-full h-full object-cover"
                    style={{ transform: 'rotate(-45deg) scale(1.5)' }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0" style={{ background: `${tile.color}33` }} />
                </div>
              ))}
            </motion.div>
          </div>

          {/* ---------------- Stats strip ---------------- */}
          <StaggerGroup className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 rounded-3xl bg-white/80 glass p-6 sm:p-8 shadow-sm" stagger={0.06}>
            {momentStats.map((s) => {
              const Icon = iconMap[s.icon] || Users;
              return (
                <StaggerItem key={s.label}>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-white"
                      style={{ backgroundColor: s.color }}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="font-display font-bold text-xl sm:text-2xl text-text-primary">
                        <Counter end={s.value} duration={1.8} suffix={s.suffix} />
                      </div>
                      <div className="text-sm font-semibold text-text-primary leading-tight">{s.label}</div>
                      <div className="text-xs text-text-secondary">{s.desc}</div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* ---------------- Featured event ---------------- */}
      <section className="relative">
        <div className="container-px">
          <div className="mx-auto max-w-7xl">
            <div className="rounded-3xl border border-primary/20 bg-white overflow-hidden grid md:grid-cols-2 shadow-sm">
              <div className="p-8 sm:p-10 flex flex-col justify-center">
                <span className="inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
                  {featuredMoment.badge}
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-text-primary">
                  {featuredMoment.title}
                </h2>
                <p className="mt-3 text-text-secondary leading-relaxed">{featuredMoment.desc}</p>

                <div className="mt-6 flex flex-wrap gap-6">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-primary" />
                    <div>
                      <div className="text-sm font-bold text-text-primary">{featuredMoment.participants}</div>
                      <div className="text-xs text-text-secondary">Participants</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-primary" />
                    <div>
                      <div className="text-sm font-bold text-text-primary">{featuredMoment.duration}</div>
                      <div className="text-xs text-text-secondary">Event Duration</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-primary" />
                    <div>
                      <div className="text-sm font-bold text-text-primary">{featuredMoment.location}</div>
                      <div className="text-xs text-text-secondary">Location</div>
                    </div>
                  </div>
                </div>

                <a
                  href={brand.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glow mt-8 inline-flex w-fit items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold bg-gradient-primary"
                >
                  View Gallery <ArrowRight size={16} />
                </a>
              </div>

              <div className="relative min-h-[260px] overflow-hidden">
                <img
                  src={featuredMoment.image}
                  alt={featuredMoment.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-radial-glow opacity-30" />
                <button
                  type="button"
                  aria-label="Previous"
                  className="absolute left-4 bottom-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-text-primary hover:bg-white transition-colors"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  className="absolute left-16 bottom-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-text-primary hover:bg-white transition-colors"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Filter tabs + grid ---------------- */}
      <section id="moments-grid" className="relative pt-16 pb-20">
        <div className="container-px">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap justify-center gap-3">
              {momentCategories.map((cat) => {
                const Icon = iconMap[cat.icon];
                const isActive = active === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActive(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                      isActive
                        ? 'border-transparent'
                        : 'text-text-primary border-slate-200 bg-white hover:border-primary/30 hover:text-primary'
                    }`}
                    style={isActive ? { color: cat.color, borderColor: `${cat.color}66`, backgroundColor: `${cat.color}1A` } : undefined}
                  >
                    <Icon size={16} /> {cat.label}
                  </button>
                );
              })}
            </div>

            <StaggerGroup className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.06}>
              {filtered.map((m) => {
                const Icon = iconMap[m.icon] || ImageOff;
                const catColor = momentCategories.find((c) => c.id === m.category)?.color || '#14B8A6';
                return (
                  <StaggerItem key={m.id}>
                    <div
                      className="accent-card group h-full rounded-3xl border border-slate-100 bg-white overflow-hidden shadow-sm"
                      style={{ '--accent': catColor }}
                    >
                      {/* Photo — currently a Lorem Picsum dummy image; swap via momentsData.js `image` field */}
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={m.image}
                          alt={m.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          className="absolute top-3 left-3 w-8 h-8 rounded-lg flex items-center justify-center text-white shadow"
                          style={{ backgroundColor: catColor }}
                        >
                          <Icon size={15} />
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-start gap-3">
                          <div className="accent-icon w-9 h-9 shrink-0 rounded-xl flex items-center justify-center">
                            <Icon size={16} />
                          </div>
                          <div>
                            <h3 className="accent-title font-display font-bold text-base text-text-primary">{m.title}</h3>
                            <p className="text-sm text-text-secondary mt-0.5">{m.desc}</p>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs text-text-secondary">
                          <span>{m.date} &middot; {m.location}</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>

            {/* CTA — links out to Instagram for the full, ever-growing photo gallery */}
            <div className="mt-14 text-center">
              <a
                href={brand.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-primary border border-primary/30 hover:bg-primary/5 transition-colors"
              >
                View More Moments <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Our Journey / Milestones ---------------- */}
      <section className="relative pb-20">
        <div className="container-px">
          <div className="mx-auto max-w-6xl">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Our Journey</span>
            <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-text-primary">Milestones We&apos;re Proud Of</h2>

            <div className="mt-10 relative">
              <div className="hidden md:block absolute top-2 left-0 right-0 h-0.5 bg-slate-200" />
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                {milestones.map((ms, i) => (
                  <div key={i} className="relative">
                    <span
                      className="hidden md:block w-4 h-4 rounded-full border-4 border-white shadow"
                      style={{ backgroundColor: ms.color }}
                    />
                    <div className="mt-3">
                      <div className="font-display font-bold text-sm" style={{ color: ms.color }}>{ms.year}</div>
                      <div className="mt-1 font-semibold text-text-primary text-sm">{ms.title}</div>
                      <p className="mt-1 text-xs text-text-secondary leading-relaxed">{ms.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Quote ---------------- */}
      <section className="relative pb-16">
        <div className="container-px">
          <div className="mx-auto max-w-6xl rounded-3xl bg-white border border-slate-100 p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
            <Quote size={36} className="text-primary shrink-0" />
            <p className="flex-1 text-lg sm:text-xl font-display font-semibold text-text-primary leading-snug text-center sm:text-left">
              Great things in business are never done by one person. They&apos;re done by a team of people.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <img src={sagarPhoto} alt={founder.name} className="w-14 h-14 rounded-full object-cover" />
              <div>
                <div className="font-display font-bold text-text-primary text-sm">{founder.name}</div>
                <div className="text-xs text-text-secondary">{founder.role}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Bottom CTA ---------------- */}
      <section className="relative pb-20">
        <div className="container-px">
          <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-radial-glow border border-primary/15 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                <Users size={20} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-text-primary">Be a Part of Our Story</h3>
                <p className="text-sm text-text-secondary">We&apos;re always looking for passionate people to join our journey.</p>
              </div>
            </div>
            <Link
              to="/about/career"
              className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold bg-gradient-primary shrink-0"
            >
              Explore Careers <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
