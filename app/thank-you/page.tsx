import Link from "next/link";
import { Cutout } from "@/components/ui/Cutout";

export default function ThankYouPage({ searchParams }: { searchParams: { orderId?: string } }) {
  return (
    <section className="bg-pink text-coal">
      <div className="wrap flex flex-col items-center pb-20 pt-12 text-center">
        <Cutout name="latte" priority sizes="440px" className="settle -mt-12 w-[78%] max-w-[440px]" />
        <h1 className="mt-8 max-w-[14ch] text-[clamp(2.9rem,7vw,6.5rem)]">Thank you for your order!</h1>
        <p className="mt-5 max-w-[52ch] text-xl">
          We’re already preheating the ovens. Our team will confirm the details shortly and send pickup or delivery
          instructions to your inbox.
        </p>
        {searchParams.orderId && (
          <p className="mt-6 bg-white px-5 py-4 break-all">
            Order number: <strong>{searchParams.orderId}</strong>
          </p>
        )}
        <Link href="/menu" className="btn-coal mt-8">
          Keep browsing treats
        </Link>
      </div>
    </section>
  );
}
