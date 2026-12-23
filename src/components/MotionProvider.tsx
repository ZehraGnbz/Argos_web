'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Honours the operating system's "reduce motion" setting for every framer-motion animation:
 * movement (slides, scaling, bouncing) is turned off for those users, fades still play.
 */
export default function MotionProvider({ children }: { children: ReactNode })
{
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
