'use client'

import type { ReactNode } from 'react'
import HomeHero from '@/components/sections/HomeHero'
import HomeCta from '@/components/sections/HomeCta'
import NetworkStory from '@/components/sections/NetworkStory'
import WhatWeDo from '@/components/sections/WhatWeDo'

/** `routeMap` vem da página (Server Component) para a biblioteca do mapa ficar fora do bundle do cliente. */
export default function HomePage({ routeMap }: { routeMap: ReactNode }) {
  return (
    <>
      <HomeHero />

      <NetworkStory map={routeMap} />

      <WhatWeDo />

      <HomeCta />
    </>
  )
}
