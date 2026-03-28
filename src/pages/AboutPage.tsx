import AnimatedSection from '@/components/common/AnimatedSection.tsx'
import { Shield, BookOpen, Users, AlertTriangle, MessageSquareText } from 'lucide-react'

function Section({ icon: Icon, title, children, delay = 0 }: {
  icon: typeof Shield; title: string; children: React.ReactNode; delay?: number
}) {
  return (
    <AnimatedSection delay={delay}>
      <div style={{
        background: 'rgba(14,14,26,0.5)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        padding: 24,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(74,144,245,0.1)', border: '1px solid rgba(74,144,245,0.2)',
          }}>
            <Icon style={{ width: 18, height: 18, color: '#4a90f5' }} />
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 600, color: '#f0f0ff' }}>{title}</h2>
        </div>
        {children}
      </div>
    </AnimatedSection>
  )
}

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 80, paddingBottom: 64, paddingLeft: 20, paddingRight: 20 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Header */}
        <AnimatedSection>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontSize: 10, fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#4a90f5', marginBottom: 12 }}>
              About
            </p>
            <h1 style={{ fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 700, color: '#f0f0ff', marginBottom: 12 }}>
              DroneWar Strategist
            </h1>
            <p style={{ fontSize: 16, color: '#9090b8', maxWidth: 620, margin: '0 auto', lineHeight: 1.65 }}>
              An open-source intelligence platform for understanding how unmanned systems are reshaping modern warfare.
              We synthesize <strong style={{ color: '#c8c8e0' }}>public official sources</strong>—defense ministry readouts, parliamentary records,
              and institutional research—with timely material from <strong style={{ color: '#c8c8e0' }}>open social platforms</strong> such as X and Reddit
              to build a fuller picture of how drone battles unfold in the field and in public discourse.
            </p>
          </div>
        </AnimatedSection>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Section icon={Shield} title="Mission" delay={0.05}>
            <p style={{ fontSize: 14, color: '#9090b8', lineHeight: 1.75, marginBottom: 14 }}>
              DroneWar Strategist exists to democratize understanding of drone warfare. By aggregating open-source intelligence,
              satellite imagery analysis, and published research into an interactive analytical platform, we make strategic-level
              insights accessible to defense professionals, researchers, policymakers, and the informed public.
            </p>
            <p style={{ fontSize: 14, color: '#9090b8', lineHeight: 1.75 }}>
              Modern battles leave traces in two parallel places: the <strong style={{ color: '#c8c8e0' }}>formal record</strong>—press briefings,
              official damage assessments, export controls, and UN or coalition statements—and the <strong style={{ color: '#c8c8e0' }}>open conversation</strong> on
              networks such as <strong style={{ color: '#c8c8e0' }}>X (Twitter)</strong> and <strong style={{ color: '#c8c8e0' }}>Reddit</strong>, where analysts, journalists, and
              participants post geolocated footage, thread-length timelines, and community-vetted claims. We treat both as part of the same OSINT
              ecosystem: institutional rigor where it exists, and grassroots signal where it can be corroborated.
            </p>
          </Section>

          <Section icon={BookOpen} title="Methodology" delay={0.1}>
            <p style={{ fontSize: 14, color: '#9090b8', lineHeight: 1.75, marginBottom: 14 }}>
              All data presented on this platform is derived exclusively from open-source intelligence (OSINT). We do not use,
              reference, or present any classified information. Where possible we triangulate narratives: a defense ministry announcement,
              a think-tank backgrounder, and independently geolocated media from social platforms should agree before we treat a detail as well-supported.
            </p>
            <p style={{ fontSize: 14, color: '#9090b8', lineHeight: 1.75, marginBottom: 16 }}>
              Our analytical framework prioritizes:
            </p>
            <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Public official sources: defense ministry and military press releases, government readouts, parliamentary or congressional testimony, and multilateral organization reporting',
                'Verified equipment losses and order-of-battle updates from dedicated OSINT projects (e.g. Oryx-style documentation)',
                'Published research from defense think tanks (RUSI, CSIS, IISS, ISW, etc.) and manufacturer or procurement documentation',
                'Congressional, parliamentary, and research service reports that cite primary open sources',
                'Geolocation and chronology from satellite imagery, mapping tools, and time-stamped open media',
                'Social platforms (X, Reddit, and similar): combat footage, local accounts, analyst threads, and community moderation—always weighed against independent verification, not taken as sole proof',
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#9090b8', lineHeight: 1.65 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#4a90f5', flexShrink: 0, fontSize: 12, marginTop: 2 }}>{i + 1}.</span>
                  {item}
                </li>
              ))}
            </ol>
          </Section>

          <Section icon={MessageSquareText} title="Why X and Reddit matter" delay={0.12}>
            <p style={{ fontSize: 14, color: '#9090b8', lineHeight: 1.75, marginBottom: 14 }}>
              Official statements rarely capture the full tempo of a drone campaign—launch cadence, failed intercepts, or improvised tactics appear first
              in the open web. On <strong style={{ color: '#c8c8e0' }}>X</strong>, conflict researchers, open-source investigators, and sometimes participants post
              short clips, maps, and time-synchronized updates that can be checked against terrain and known front lines. On <strong style={{ color: '#c8c8e0' }}>Reddit</strong>,
              long-form discussion threads and specialized communities often aggregate links, translate primary-language sources, and stress-test claims
              in ways a single institutional report cannot.
            </p>
            <p style={{ fontSize: 14, color: '#9090b8', lineHeight: 1.75 }}>
              We reference this layer not to chase virality, but to pursue a <strong style={{ color: '#c8c8e0' }}>more comprehensive overview</strong> of each battle:
              what governments say happened, what independent analysts reconstruct, and what the open crowd can verify or falsify in near real time.
              Every social-sourced angle is treated as provisional until it aligns with imagery, official data, or established OSINT practice.
            </p>
          </Section>

          <Section icon={Users} title="Source organizations & channels" delay={0.15}>
            <p style={{ fontSize: 14, color: '#9090b8', lineHeight: 1.7, marginBottom: 14 }}>
              The list below is representative, not exhaustive. It sits alongside routine monitoring of <strong style={{ color: '#c8c8e0' }}>public official</strong> feeds
              (allied defense portals, treaty-body documents, procurement notices) and <strong style={{ color: '#c8c8e0' }}>open social</strong> channels where drone-war
              discourse is most active—including major investigator accounts and conflict subreddits that surface primary material.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 8 }}>
              {[
                'Royal United Services Institute (RUSI)',
                'Center for Strategic & International Studies (CSIS)',
                'Oryx OSINT (Equipment Losses)',
                'International Institute for Strategic Studies (IISS)',
                'Naval News',
                'War on the Rocks',
                'Congressional Research Service (CRS)',
                "IHS Jane's Defence",
                'Institute for the Study of War (ISW)',
                'Bellingcat',
                'Defense One',
                'The War Zone (The Drive)',
              ].map(source => (
                <div key={source} style={{ fontSize: 13, color: '#9090b8', padding: '6px 0' }}>{source}</div>
              ))}
            </div>
          </Section>

          <Section icon={AlertTriangle} title="Disclaimer" delay={0.2}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Classification', text: 'All content on this platform is UNCLASSIFIED. No classified or controlled information is used, referenced, or presented.' },
                { label: 'Purpose', text: 'This platform is designed for educational and analytical purposes. It is intended to support defense research, academic study, and informed public discourse about emerging military technologies and their strategic implications.' },
                { label: 'Accuracy', text: 'While we strive for accuracy, combat data is inherently uncertain. Cost estimates, casualty figures, and operational details are based on best available open-source information—including official releases and, where corroborated, material from social platforms such as X and Reddit—and may contain inaccuracies. Claims that originate primarily from unverified social posts should be treated with extra caution. All data should be treated as analytical estimates, not verified facts.' },
                { label: 'No endorsement', text: 'Analysis of military operations and weapons systems does not constitute endorsement of any party, nation, or military action. We analyze effectiveness and strategy from a technical perspective without political advocacy.' },
              ].map(item => (
                <p key={item.label} style={{ fontSize: 13, color: '#9090b8', lineHeight: 1.6 }}>
                  <strong style={{ color: '#f0f0ff' }}>{item.label}:</strong> {item.text}
                </p>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  )
}
