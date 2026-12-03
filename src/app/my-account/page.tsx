import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your Iori account, orders, and profile settings.",
};

export default function MyAccountPage() {
  return (
    <section className="section mt-50 mb-70">
      <div className="container">
        <h1 className="color-brand-1 mb-30">My Account</h1>
        <div className="row">
          <div className="col-lg-4 mb-30">
            <div className="p-25 bd-rd8 border">
              <ul className="list-unstyled mb-0">
                <li className="mb-15"><Link href="/my-account" className="font-md-bold color-brand-1">Dashboard</Link></li>
                <li className="mb-15"><Link href="/cart" className="font-md color-grey-500">Orders &amp; Cart</Link></li>
                <li className="mb-15"><Link href="/login" className="font-md color-grey-500">Sign In</Link></li>
                <li><Link href="/register" className="font-md color-grey-500">Create Account</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="p-30 bd-rd8 border">
              <h4 className="color-brand-1 mb-15">Account Overview</h4>
              <p className="font-md color-grey-500">
                From your account dashboard you can view your recent orders, manage your billing details, and edit your password.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
