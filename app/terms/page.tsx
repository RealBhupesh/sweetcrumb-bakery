export default function TermsPage() {
  return (
    <div className="wrap py-16 sm:py-24">
      <h1 className="text-[clamp(2.75rem,7vw,6rem)] text-brand">Terms and conditions</h1>
      <div className="mt-8 max-w-[65ch] space-y-5 text-xl leading-relaxed">
        <p>
          By placing an order with SweetCrumb Bakery you agree to our policies regarding lead times, deposits, cancellations, and product care instructions.
        </p>
        <p>
          Custom orders require a 50% deposit to secure your date. Cancellations made within 72 hours of pick-up are non-refundable. We are not responsible for damage to products once they leave the bakery.
        </p>
      </div>
    </div>
  );
}
