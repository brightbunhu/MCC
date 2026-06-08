import React from 'react';
import { FiBookOpen, FiCompass, FiShield, FiUsers, FiAward } from 'react-icons/fi';
import { initialTeam } from '../../data/mockData';
import PageTransition from '../../components/PageTransition';

const About = () => {
  const coreValues = [
    {
      icon: <FiBookOpen />,
      title: "Faith-Centered Liturgy",
      desc: "Our arrangements and compositions align strictly with Roman Catholic theology and liturgical rubrics, enriching celebrations."
    },
    {
      icon: <FiUsers />,
      title: "Choral Unity",
      desc: "We promote brotherhood and sisterhood among singers, building a community that prays together and supports one another."
    },
    {
      icon: <FiAward />,
      title: "Musical Excellence",
      desc: "We pursue high artistic standards in vocal production, breathing, and pitch training to give God our absolute finest voices."
    },
    {
      icon: <FiCompass />,
      title: "Active Evangelization",
      desc: "We carry the gospel message beyond the parish, ministering to remote rural areas and digital audiences worldwide."
    }
  ];

  const timelineMilestones = [
    {
      year: "2023",
      title: "Establishment & First Session",
      desc: "Midlands Catholic Chorale was founded in Gweru by Tinashe Chigova and a dedicated team of choir directors to record original compositions. Our first rehearsals took place at Regina Mundi."
    },
    {
      year: "2024",
      title: "Debut Album 'Mwari Mupenyu'",
      desc: "Released our first full studio album. Tracks like 'Ngatinamatei' were broadcast on national radio stations, establishing the group's signature Shona liturgical arrangements."
    },
    {
      year: "2025",
      title: "Regional Outreach & Bulawayo Concert",
      desc: "Travelled on our first regional tour to Bulawayo's Basilica. Initiated charity outposts in Shurugwi, donating food hampers and sharing liturgical workshops with rural parish choirs."
    },
    {
      year: "2026",
      title: "Choral Hymn Festival & Future Plans",
      desc: "Organized the inaugural Midlands Choral Festival and entered the studio to record our second album, incorporating traditional drums (Ngoma) and advanced polyphonic harmonies."
    }
  ];

  return (
    <PageTransition>
      {/* 1. Header Banner */}
      <section className="relative py-20 bg-navy-950 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1440&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Who We Are</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Our Journey of Praise</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Discover the history, core spiritual pillars, and leadership driving the Midlands Catholic Chorale music ministry.
          </p>
        </div>
      </section>

      {/* 2. Organization Story */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Singing a New Song to the Lord</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Midlands Catholic Chorale (MCC) was founded in 2023 in the heart of Gweru, Zimbabwe. We arose from a shared vision among local choristers who observed a gap in the availability of high-quality, recorded Catholic choral music. Traditional hymns of great beauty were rarely digitized, risking their gradual disappearance.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our mission became twofold: **preserving the musical heritage** of the Catholic Church in Zimbabwe and **serving as an instrument of evangelization**. By organizing vocalists from different parishes in the Midlands Province, we created a unified voice capable of recording professional-grade studio sessions.
            </p>
            <div className="flex border-l-4 border-primary pl-4 py-2 my-4 bg-primary/5 rounded-r-xl">
              <p className="text-xs italic text-slate-300">
                "We do not sing to perform; we sing to pray. Our voices are tools to carry the scripture to hearts that might otherwise remain closed."
                <span className="block font-bold text-primary text-[10px] mt-1 uppercase tracking-wider">— Tinashe Chigova, Founder</span>
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-3xl blur-xl" />
            <img 
              src="https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80" 
              alt="Choir Singing" 
              className="relative z-10 w-full object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="bg-navy-950 py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs text-secondary font-bold uppercase tracking-widest">Our Framework</span>
            <h2 className="text-3xl font-extrabold text-white">Values That Guide Our Ministry</h2>
            <p className="text-slate-400 text-sm">
              We coordinate our spiritual exercises and vocal training around four fundamental concepts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div 
                key={idx} 
                className="glass-panel p-6 rounded-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xl">
                  {val.icon}
                </div>
                <h3 className="text-base font-bold text-white">{val.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Founder Profile & Bio */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1 flex justify-center">
              <img 
                src={initialTeam[0].image} 
                alt={initialTeam[0].name} 
                className="w-56 h-56 rounded-full object-cover border-4 border-primary/20 glow-primary"
              />
            </div>
            
            <div className="lg:col-span-2 space-y-4">
              <span className="text-xs text-primary font-bold uppercase tracking-widest">Founder & Musical Director</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{initialTeam[0].name}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Tinashe holds a Master's degree in Musicology and has served as a liturgical consultant and choral conductor for over 15 years. Before starting Midlands Catholic Chorale, he successfully directed various cathedral choirs, standardizing choral notation guidelines across regional parishes.
              </p>
              <blockquote className="border-l-2 border-secondary pl-4 py-1 italic text-xs text-slate-400">
                "Our music is designed to act as a bridge. In times of grief, a sacred song is a healing balm. In times of joy, it is an exclamation of gratitude. Midlands Catholic Chorale is dedicated to providing that bridge for every Catholic home in Zimbabwe."
              </blockquote>
              <div className="pt-2 text-xs text-slate-400">
                <p>Email: <span className="text-white font-semibold">{initialTeam[0].email}</span></p>
                <p>Specialty: <span className="text-primary font-semibold">{initialTeam[0].instruments}</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Leadership Team */}
      <section className="py-20 bg-navy-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs text-accent font-bold uppercase tracking-widest">Ministry Pillars</span>
            <h2 className="text-3xl font-extrabold text-white">Our Leadership Team</h2>
            <p className="text-slate-400 text-sm">
              The coordinators and section leaders overseeing the rehearsals, schedules, and recordings of the Chorale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {initialTeam.map((member) => (
              <div 
                key={member.id} 
                className="group bg-navy-900 border border-white/5 rounded-2xl overflow-hidden hover:border-primary/20 transition-all duration-300"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-[10px] text-primary uppercase font-bold tracking-widest">Specialty</p>
                    <p className="text-xs text-white font-semibold">{member.instruments}</p>
                  </div>
                </div>
                
                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors">{member.name}</h3>
                  <p className="text-xs text-secondary font-semibold">{member.role}</p>
                  <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Historical Timeline */}
      <section className="py-24 max-w-5xl mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Timeline Milestones</span>
          <h2 className="text-3xl font-extrabold text-white">Our Historical Milestones</h2>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-12">
          {timelineMilestones.map((mile, idx) => (
            <div key={idx} className="relative pl-8 sm:pl-12">
              {/* Year indicator left */}
              <div className="hidden md:flex absolute -left-32 top-1 w-24 text-right justify-end font-extrabold text-lg text-primary tracking-wide">
                {mile.year}
              </div>

              {/* Node Bullet */}
              <div className="absolute -left-[9px] top-2.5 w-4.5 h-4.5 rounded-full bg-navy-900 border-2 border-primary flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
              </div>

              {/* Content Box */}
              <div className="glass-panel p-6 rounded-2xl space-y-2">
                <span className="inline-block md:hidden text-xs text-primary font-bold mb-1">{mile.year}</span>
                <h3 className="text-base font-bold text-white">{mile.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{mile.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
};

export default About;
