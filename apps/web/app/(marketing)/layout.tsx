import { MobileBookBar } from '@/components/chrome';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div>{children}</div>
      <MobileBookBar />
    </>
  );
}
