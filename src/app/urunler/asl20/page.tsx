import { permanentRedirect } from 'next/navigation';

// ASL-20 was renamed to ASL-40 for good: a permanent (308) redirect tells search engines to move to the new URL.
export default function ASL40LegacyRedirectPage()
{
    permanentRedirect('/urunler/asl40');
}
