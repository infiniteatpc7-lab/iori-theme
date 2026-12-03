"use client";

export default function CheckoutPage() {
  return (
    <section className="section mt-50 mb-70">
      <div className="container">
        <h1 className="color-brand-1 mb-30">Checkout</h1>
        <form onSubmit={(e) => e.preventDefault()} className="row">
          <div className="col-lg-7 mb-30">
            <div className="p-30 bd-rd8 border">
              <h4 className="color-brand-1 mb-20">Billing Details</h4>
              <div className="form-group mb-20">
                <input className="form-control" type="text" placeholder="Full Name" />
              </div>
              <div className="form-group mb-20">
                <input className="form-control" type="email" placeholder="Email Address" />
              </div>
              <div className="form-group mb-20">
                <input className="form-control" type="text" placeholder="Billing Address" />
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="p-30 bd-rd8 border">
              <h4 className="color-brand-1 mb-20">Order Summary</h4>
              <div className="d-flex justify-content-between mb-15">
                <span>Iori SaaS Analytics Pro</span>
                <strong>$49.00</strong>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-25">
                <strong>Total</strong>
                <strong className="color-brand-1">$49.00</strong>
              </div>
              <button className="btn btn-brand-1-full" type="submit">
                Place Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
