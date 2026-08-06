import { ImageResponse } from 'next/og';
 
export const runtime = 'edge';
export const alt = 'Aurevix AI - Premium AI Consulting';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
 
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(to bottom right, #3B1020, #6B1F3A)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 100, fontWeight: 900, color: '#C9A227', marginBottom: 20 }}>
          AUREVIX AI
        </div>
        <div style={{ fontSize: 40, fontWeight: 500, color: '#F8F1E7', letterSpacing: '2px' }}>
          Where AI Meets Business Strategy
        </div>
      </div>
    ),
    { ...size }
  );
}
