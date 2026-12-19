import { cn } from '@/shared/utils/cn'

export const homeStyles = {
  page: cn(
    'xvals-home relative isolate min-h-dvh overflow-x-clip bg-[#fbf6ef] font-[Jost,sans-serif] text-[#4a1d3f]',
  ),
  skipLink: cn(
    'sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#2b0f24] focus:px-5 focus:py-3 focus:text-white',
  ),
  header: cn(
    'flex min-h-18 shrink-0 items-center justify-between gap-5 border-b border-[#4a1d3f]/20 px-[5.26%] py-2 font-[Jost,sans-serif] text-[#4a1d3f] md:h-[5vw] md:max-h-20',
  ),
  brand: cn('shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4'),
  logo: cn('block h-auto w-28 sm:w-32 lg:w-36'),
  navigation: cn('flex flex-wrap items-center justify-end gap-x-4 gap-y-1 sm:gap-x-8 lg:gap-x-11'),
  navLink: cn(
    'rounded-sm py-2 text-[13px] transition-colors hover:text-[#2b0f24] hover:underline hover:decoration-[#b8893b] hover:underline-offset-6 focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-sm xl:text-base',
  ),
  chapterLink: cn(
    'rounded-full border border-[#4a1d3f] bg-[#4a1d3f] px-4 py-2 text-[13px] font-medium text-[#fbf6ef] transition-colors hover:border-[#2b0f24] hover:bg-[#2b0f24] hover:text-[#e8b4b8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8893b] sm:px-6 xl:text-base',
  ),
  main: cn('relative'),
  scene: cn('theatre-scene'),
  title: cn('theatre-title'),
} as const
