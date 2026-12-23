import type { Metadata } from 'next';

// The page itself is a client component, so its metadata lives here.
// Title = the page's heading; description = the page's first sentence.
export const metadata: Metadata = {
    title: 'Çerez (Cookie) Politikası',
    description: 'Argos Elektro-Optik olarak, yönetmekte olduğumuz internet sitesinin ziyaretçilerinin gizlilik ve kişisel verilerinin korunması haklarını gözeterek ziyaretçilerimize daha iyi bir kullanım deneyimi sağlayabilmek için kişisel verilerini işlemekte ve internet çerezlerini kullanmaktayız.',
    alternates: { canonical: '/cerez-politikasi' },
};

export default function CookiePolicyLayout({ children }: { children: React.ReactNode })
{
    return children;
}
