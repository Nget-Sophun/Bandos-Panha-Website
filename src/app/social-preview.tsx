import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { fallbackPublicSiteSettings, getPublicSiteSettings } from '@/lib/settings';

export const alt = 'Bandos Panha International School crest with editorial green and gold social preview';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

async function getLogoDataUri() {
  const logoPath = path.join(process.cwd(), 'public', 'logo-bandospanha.svg');
  const logoMarkup = await readFile(logoPath, 'utf8');

  return `data:image/svg+xml;base64,${Buffer.from(logoMarkup).toString('base64')}`;
}

export async function createSocialPreviewImage() {
  const [logoSrc, settings] = await Promise.all([
    getLogoDataUri(),
    getPublicSiteSettings().catch(fallbackPublicSiteSettings),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          width: '100%',
          height: '100%',
          padding: 40,
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #083f24 0%, #0a5d35 52%, #0c6b3c 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -80,
            right: -40,
            width: 260,
            height: 260,
            borderRadius: 9999,
            background: '#c7a641',
            opacity: 0.16,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -100,
            left: -20,
            width: 300,
            height: 300,
            borderRadius: 9999,
            background: '#f5ead0',
            opacity: 0.08,
          }}
        />

        <div
          style={{
            display: 'flex',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            borderRadius: 30,
            border: '3px solid #c8a645',
            background: '#f7f1e3',
            boxShadow: '0 18px 60px rgba(0, 0, 0, 0.18)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flex: 1,
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '52px 54px 46px',
              color: '#102a1b',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 3,
                    borderRadius: 999,
                    background: '#c8a645',
                  }}
                />
                <div
                  style={{
                    color: '#6d5a18',
                    fontSize: 24,
                    letterSpacing: 4,
                    textTransform: 'uppercase',
                  }}
                >
                  The Prestigious Curator
                </div>
              </div>

              <div
                style={{
                  maxWidth: 620,
                  fontSize: 70,
                  fontWeight: 700,
                  lineHeight: 1.05,
                }}
              >
                {settings.displayName}
              </div>

              <div
                style={{
                  maxWidth: 600,
                  color: '#35523f',
                  fontSize: 32,
                  lineHeight: 1.35,
                }}
              >
                {settings.seoDescription}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: 14,
                flexWrap: 'wrap',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: 999,
                  padding: '12px 20px',
                  background: '#e9dfbb',
                  color: '#5b4a10',
                  fontSize: 24,
                  fontWeight: 600,
                }}
              >
                Admissions
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: 999,
                  padding: '12px 20px',
                  background: '#e9dfbb',
                  color: '#5b4a10',
                  fontSize: 24,
                  fontWeight: 600,
                }}
              >
                Campuses
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: 999,
                  padding: '12px 20px',
                  background: '#e9dfbb',
                  color: '#5b4a10',
                  fontSize: 24,
                  fontWeight: 600,
                }}
              >
                Programs
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              width: 360,
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '26px 28px',
              background: 'linear-gradient(180deg, #0d5f35 0%, #083f24 100%)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  borderRadius: 999,
                  padding: '8px 14px',
                  background: 'rgba(247, 241, 227, 0.15)',
                  color: '#f7f1e3',
                  fontSize: 20,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                }}
              >
                Official Website
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  width: 260,
                  height: 260,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 36,
                  border: '4px solid #c8a645',
                  background: '#fffdf7',
                  boxShadow: '0 14px 32px rgba(0, 0, 0, 0.18)',
                }}
              >
                <img
                  src={logoSrc}
                  alt="Bandos Panha International School logo"
                  width={180}
                  height={180}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                color: '#d8ceb0',
              }}
            >
              <div
                style={{
                  fontSize: 22,
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                }}
              >
                Cambodia
              </div>
              <div
                style={{
                  color: '#f7f1e3',
                  fontSize: 28,
                  lineHeight: 1.3,
                }}
              >
                Green heritage, warm gold accents, and a modern academic identity.
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
