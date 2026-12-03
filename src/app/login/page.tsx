"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <section className="section box-page-login mt-70 mb-70">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-8">
            <div className="box-login p-40 bd-rd8 border">
              <h2 className="color-brand-1 mb-10">Sign In</h2>
              <p className="font-md color-grey-500 mb-30">
                Welcome back! Please enter your details.
              </p>
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-group mb-20">
                  <label className="font-sm-bold color-brand-1 mb-10">Email</label>
                  <input className="form-control" type="email" placeholder="Enter your email" />
                </div>
                <div className="form-group mb-20">
                  <label className="font-sm-bold color-brand-1 mb-10">Password</label>
                  <input className="form-control" type="password" placeholder="Enter password" />
                </div>
                <div className="form-group mb-25">
                  <button className="btn btn-brand-1-full font-sm" type="submit">
                    Sign In
                  </button>
                </div>
              </form>
              <div className="text-center font-sm color-grey-500">
                Don&apos;t have an account?{" "}
                <Link className="color-brand-1 font-sm-bold" href="/register">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
