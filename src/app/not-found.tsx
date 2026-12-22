import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap py-32">
      <h1 className="display h-l">This page didn&apos;t rank. It doesn&apos;t exist.</h1>
      <p className="lede mt-5 text-slate-ink">The address may be mistyped, or the page has moved.</p>
      <div className="mt-8">
        <Button href="/">Back to the homepage</Button>
      </div>
    </section>
  );
}
