import { ImageResponse } from 'next/og'

export const alt = 'Kviz Matura — 1.581 pitanje za maturu i završni ispit'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const options = [
  { letter: 'A', text: '20', correct: false },
  { letter: 'B', text: '24', correct: true },
  { letter: 'C', text: '28', correct: false },
]

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#07150f',
          color: '#ffffff',
          padding: '56px 64px',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: '-120px',
            top: '-140px',
            width: '460px',
            height: '460px',
            borderRadius: '999px',
            background: 'rgba(163, 230, 53, 0.16)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '-160px',
            bottom: '-220px',
            width: '460px',
            height: '460px',
            borderRadius: '999px',
            background: 'rgba(16, 185, 129, 0.18)',
            display: 'flex',
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                display: 'flex',
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: '#a3e635',
                color: '#07150f',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px',
                fontWeight: 800,
              }}
            >
              K
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: '24px',
                fontWeight: 700,
                letterSpacing: '4px',
                color: '#bef264',
              }}
            >
              KVIZ MATURA
            </div>
            <div
              style={{
                display: 'flex',
                marginLeft: 'auto',
                padding: '10px 18px',
                borderRadius: '999px',
                border: '1px solid rgba(163,230,53,0.4)',
                background: 'rgba(163,230,53,0.12)',
                color: '#bef264',
                fontSize: '20px',
                fontWeight: 600,
              }}
            >
              24h probno · 5 KM do kraja godine
            </div>
          </div>

          <div style={{ display: 'flex', gap: '44px', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  fontSize: '74px',
                  fontWeight: 800,
                  lineHeight: 1.02,
                  letterSpacing: '-2.5px',
                }}
              >
                Matura je pred vratima.
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: '74px',
                  fontWeight: 800,
                  lineHeight: 1.02,
                  letterSpacing: '-2.5px',
                  color: '#a3e635',
                  marginTop: '4px',
                }}
              >
                Ti si korak ispred.
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '14px',
                  marginTop: '28px',
                  fontSize: '25px',
                  color: '#d1fae5',
                }}
              >
                <span>1.581 pitanje</span>
                <span>·</span>
                <span>3 predmeta</span>
                <span>·</span>
                <span>osnovna i srednja škola</span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '330px',
                background: '#ffffff',
                color: '#0f172a',
                borderRadius: '26px',
                padding: '22px',
                gap: '12px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', fontSize: '18px', fontWeight: 700 }}>
                  Matematika
                </div>
                <div
                  style={{
                    display: 'flex',
                    background: '#f1f5f9',
                    color: '#64748b',
                    borderRadius: '999px',
                    padding: '5px 10px',
                    fontSize: '14px',
                    fontWeight: 700,
                  }}
                >
                  03 / 10
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: '20px',
                  fontWeight: 700,
                  lineHeight: 1.3,
                  marginTop: '4px',
                }}
              >
                Kolika je vrijednost izraza 2³ + 4 · 3?
              </div>
              {options.map(o => (
                <div
                  key={o.letter}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    border: `2px solid ${o.correct ? '#10b981' : '#e2e8f0'}`,
                    background: o.correct ? '#ecfdf5' : '#f8fafc',
                    borderRadius: '14px',
                    padding: '10px 12px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      width: '26px',
                      height: '26px',
                      borderRadius: '8px',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      fontWeight: 800,
                      background: o.correct ? '#10b981' : '#ffffff',
                      color: o.correct ? '#ffffff' : '#64748b',
                    }}
                  >
                    {o.letter}
                  </div>
                  <div style={{ display: 'flex', fontSize: '20px', fontWeight: 700, color: '#334155' }}>
                    {o.text}
                  </div>
                </div>
              ))}
              <div
                style={{
                  display: 'flex',
                  background: '#10b981',
                  color: '#ffffff',
                  borderRadius: '14px',
                  padding: '10px 12px',
                  fontSize: '16px',
                  fontWeight: 700,
                }}
              >
                Tačno! Odličan odgovor.
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              fontSize: '21px',
              color: '#6ee7b7',
            }}
          >
            <span>Matematika</span>
            <span>·</span>
            <span>Bosanski jezik</span>
            <span>·</span>
            <span>Engleski jezik</span>
            <span style={{ marginLeft: 'auto', color: '#a3e635', fontWeight: 700 }}>
              eksternamatura.vercel.app
            </span>
          </div>
        </div>
      </div>
    ),
    size
  )
}
