import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <main className="pt-20 min-h-[70vh] flex items-center justify-center px-margin-mobile">
      <div className="text-center max-w-lg">
        <div className="w-16 h-16 rounded-xl bg-nomatic-mint-light flex items-center justify-center mx-auto mb-6">
          <Icon name="travel_explore" className="text-3xl text-nomatic-navy" />
        </div>
        <p className="font-display-lg text-6xl font-bold text-nomatic-navy mb-2">404</p>
        <h1 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-3">
          This page took a detour.
        </h1>
        <p className="text-nomatic-navy/70 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/" variant="primary">
            Back home
          </Button>
          <Button href="/ai-tools" variant="ghost">
            Explore AI tools
          </Button>
        </div>
      </div>
    </main>
  );
}
