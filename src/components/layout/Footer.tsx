import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-1">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 width-20 footer-content">
              <div className="mb-10">
                <img src="/assets/imgs/template/logo.svg" alt="Iori" />
              </div>
              <p className="font-md mb-20 color-grey-400">
                4517 Washington Ave.
                <br />
                Manchester, Kentucky 39495
              </p>
              <div className="font-md mb-20 color-grey-400">
                <strong className="font-md-bold">Hours:</strong> 8:00 - 17:00, Mon - Sat
              </div>
              <h6 className="color-brand-1">Follow Us</h6>
              <div className="mt-15">
                <a className="icon-socials icon-facebook" href="#facebook" aria-label="Facebook" />
                <a className="icon-socials icon-instagram" href="#instagram" aria-label="Instagram" />
                <a className="icon-socials icon-twitter" href="#twitter" aria-label="Twitter" />
                <a className="icon-socials icon-youtube" href="#youtube" aria-label="YouTube" />
                <a className="icon-socials icon-linkedin" href="#linkedin" aria-label="LinkedIn" />
              </div>
            </div>
            <div className="col-lg-3 width-16 mb-30 footer-content">
              <h5 className="mb-10 color-brand-1">About Us</h5>
              <ul className="menu-footer">
                <li><Link href="/about-us">Mission &amp; Vision</Link></li>
                <li><Link href="/team">Our Team</Link></li>
                <li><Link href="/job-listing">Careers</Link></li>
                <li><Link href="/portfolio">Portfolio</Link></li>
                <li><Link href="/blog">Testimonials</Link></li>
              </ul>
            </div>
            <div className="col-lg-3 width-16 mb-30 footer-content">
              <h5 className="mb-10 color-brand-1">Ressources</h5>
              <ul className="menu-footer">
                <li><Link href="/our-services">Project management</Link></li>
                <li><Link href="/case-study-one">Solutions</Link></li>
                <li><Link href="/case-study-two">For customers</Link></li>
                <li><Link href="/pricing">Pricing</Link></li>
                <li><Link href="/help-center">Help Center</Link></li>
              </ul>
            </div>
            <div className="col-lg-3 width-16 mb-30 footer-content">
              <h5 className="mb-10 color-brand-1">We offer</h5>
              <ul className="menu-footer">
                <li><Link href="/our-services">Marketing</Link></li>
                <li><Link href="/our-services">Consulting</Link></li>
                <li><Link href="/shop">Shop</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>
            </div>
            <div className="col-lg-3 width-23 footer-content">
              <h5 className="mb-10 color-brand-1">App &amp; Payment</h5>
              <div>
                <p className="font-md color-grey-400">
                  Download our Apps and get extra 15% Discount on your first Order...!
                </p>
                <div className="mt-20">
                  <a className="mr-10" href="#appstore">
                    <img
                      src="/assets/imgs/template/appstore.png"
                      alt="App Store"
                    />
                  </a>
                  <a href="#googleplay">
                    <img
                      src="/assets/imgs/template/google-play.png"
                      alt="Google Play"
                    />
                  </a>
                </div>
                <p className="font-md color-grey-400 mt-20 mb-10">
                  Secured Payment Gateways
                </p>
                <img
                  src="/assets/imgs/template/payment-method.png"
                  alt="Payment Methods"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-2">
        <div className="container">
          <div className="footer-bottom">
            <div className="row">
              <div className="col-lg-6 col-md-12 text-center text-lg-start">
                <div className="footer-nav-menu menu-bottom color-grey-300">
                  <ul>
                    <li><Link href="/terms-conditions">Privacy Policy</Link></li>
                    <li><Link href="/terms-conditions">Cookies</Link></li>
                    <li><Link href="/terms-conditions">Terms of service</Link></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 text-center text-lg-end">
                <span className="color-grey-300 font-md">
                  &copy; {new Date().getFullYear()} Iori Official. All rights reserved.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
