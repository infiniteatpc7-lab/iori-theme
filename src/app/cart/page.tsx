import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your selected items in your Iori shopping cart.",
};

export default function CartPage() {
  return (
    <section className="section mt-50 mb-70">
      <div className="container">
        <h1 className="color-brand-1 mb-30">Shopping Cart</h1>
        <div className="p-30 bd-rd8 border">
          <div className="row align-items-center mb-20 pb-20 border-bottom">
            <div className="col-md-6">
              <h5 className="color-brand-1">Iori SaaS Analytics Pro</h5>
            </div>
            <div className="col-md-3">
              <span className="font-md-bold color-brand-1">$49.00</span>
            </div>
            <div className="col-md-3 text-md-end">
              <Link href="/checkout" className="btn btn-brand-1 hover-up">
                Proceed to Checkout
              </Link>
            </div>
          </div>
          <Link href="/shop" className="btn btn-default font-sm-bold">
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
