import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/images";

export default function ThankYouPage({ searchParams }: { searchParams: { orderId?: string } }) {
  return (
    <section className="bg-page">
      <div className="wrap flex flex-col items-center pb-20 pt-12 text-center">
        <div className="relative aspect-[4/3] w-full max-w-[440px] bg-linen">
          <Image
            src={photo("1541167760496-1628856ab772", 900)}
            alt="Barista pouring a latte"
            fill
            priority
            className="object-cover"
            sizes="440px"
          />
        </div>
        <h1 className="mt-8 text-[2.5rem] sm:text-6xl">Thank you for your order!</h1>
        <p className="mt-5 max-w-[52ch] text-lg text-ink/85">
          We’re already preheating the ovens. Our team will confirm the details shortly and send pickup or delivery
          instructions to your inbox.
        </p>
        {searchParams.orderId && (
          <p className="note-ok mt-6 break-all">
            Order number: <strong>{searchParams.orderId}</strong>
          </p>
        )}
        <Link href="/menu" className="btn-primary mt-8">
          Keep browsing treats
        </Link>
      </div>
    </section>
  );
}
