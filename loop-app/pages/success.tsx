export default function Success() {
  return (
    <div className="card max-w-lg mx-auto text-center">
      <h1 className="text-2xl font-bold mb-2">Thanks for your purchase!</h1>
      <p className="text-neutral-300">Your order is being processed. You will receive an email receipt from Stripe.</p>
      <a className="btn mt-4" href="/marketplace">Back to marketplace</a>
    </div>
  );
}
