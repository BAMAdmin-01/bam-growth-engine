import { MobileBookBar } from '@/components/chrome';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="pb-24 md:pb-0">{children}</div>
      <MobileBookBar />
    </>
  );
}
