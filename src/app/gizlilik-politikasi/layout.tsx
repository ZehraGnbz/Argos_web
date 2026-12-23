import type { Metadata } from 'next';

// The page itself is a client component, so its metadata lives here.
// Title = the page's heading; description = the page's first sentence.
export const metadata: Metadata = {
    title: 'Gizlilik Politikası',
    description: 'Argos Elektro-Optik olarak, ziyaretçilerimizin gizliliğine ve kişisel verilerinin korunmasına büyük önem veriyoruz.',
    alternates: { canonical: '/gizlilik-politikasi' },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode })
{
    return children;
}
