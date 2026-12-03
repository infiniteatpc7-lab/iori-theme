"use client";

import Link from "next/link";

export default function MobileMenu() {
  return (
    <div className="mobile-header-active mobile-header-wrapper-style perfect-scrollbar">
      <div className="mobile-header-wrapper-inner">
        <div className="mobile-header-content-area">
          <div className="mobile-logo">
            <Link className="d-flex" href="/">
              <img alt="Iori" src="/assets/imgs/template/logo.svg" />
            </Link>
          </div>
          <div className="burger-icon">
            <span className="burger-icon-top"></span>
            <span className="burger-icon-mid"></span>
            <span className="burger-icon-bottom"></span>
          </div>
          <div className="perfect-scroll">
            <div className="mobile-menu-wrap mobile-header-border">
              <ul className="nav nav-tabs nav-tabs-mobile mt-25" role="tablist">
                <li>
                  <a
                    className="active"
                    href="#tab-menu"
                    data-bs-toggle="tab"
                    role="tab"
                    aria-controls="tab-menu"
                    aria-selected="true"
                  >
                    <svg
                      className="w-6 h-6 icon-16"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                    Menu
                  </a>
                </li>
                <li>
                  <a
                    href="#tab-account"
                    data-bs-toggle="tab"
                    role="tab"
                    aria-controls="tab-account"
                    aria-selected="false"
                  >
                    <svg
                      className="w-6 h-6 icon-16"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Account
                  </a>
                </li>
                <li>
                  <a
                    href="#tab-notification"
                    data-bs-toggle="tab"
                    role="tab"
                    aria-controls="tab-notification"
                    aria-selected="false"
                  >
                    <svg
                      className="w-6 h-6 icon-16"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                      />
                    </svg>
                    Notification
                  </a>
                </li>
              </ul>

              <div className="tab-content">
                <div
                  className="tab-pane fade active show"
                  id="tab-menu"
                  role="tabpanel"
                  aria-labelledby="tab-menu"
                >
                  <nav className="mt-15">
                    <ul className="mobile-menu font-heading">
                      <li className="has-children">
                        <Link href="/">Home</Link>
                        <ul className="sub-menu">
                          <li><Link href="/">Homepage - 1</Link></li>
                          <li><Link href="/homepage-2">Homepage - 2</Link></li>
                          <li><Link href="/homepage-3">Homepage - 3</Link></li>
                          <li><Link href="/homepage-4">Homepage - 4</Link></li>
                          <li><Link href="/homepage-5">Homepage - 5</Link></li>
                          <li><Link href="/homepage-6">Homepage - 6</Link></li>
                          <li><Link href="/homepage-7">Homepage - 7</Link></li>
                          <li><Link href="/homepage-8">Homepage - 8</Link></li>
                          <li><Link href="/homepage-9">Homepage - 9</Link></li>
                          <li><Link href="/homepage-10">Homepage - 10</Link></li>
                          <li><Link href="/homepage-11">Homepage - 11</Link></li>
                          <li><Link href="/homepage-12">Homepage - 12</Link></li>
                        </ul>
                      </li>
                      <li className="has-children">
                        <Link href="/about-us">Company</Link>
                        <ul className="sub-menu">
                          <li><Link href="/about-us">About Us</Link></li>
                          <li><Link href="/our-services">Our Services</Link></li>
                          <li><Link href="/team">Meet Our Team</Link></li>
                          <li><Link href="/help-center">Help Center</Link></li>
                          <li><Link href="/terms-conditions">Terms &amp; Conditions</Link></li>
                        </ul>
                      </li>
                      <li className="has-children">
                        <Link href="/job-listing">Career</Link>
                        <ul className="sub-menu">
                          <li><Link href="/job-listing">Career Listing</Link></li>
                          <li><Link href="/job-details">Job Details</Link></li>
                        </ul>
                      </li>
                      <li className="has-children">
                        <Link href="/blog">Blog</Link>
                        <ul className="sub-menu">
                          <li><Link href="/blog">Blog Grid</Link></li>
                          <li><Link href="/blog-listing-1">Blog Listing 1</Link></li>
                          <li><Link href="/blog-listing-2">Blog Listing 2</Link></li>
                        </ul>
                      </li>
                      <li className="has-children">
                        <Link href="/portfolio">Pages</Link>
                        <ul className="sub-menu">
                          <li><Link href="/portfolio">Portfolio</Link></li>
                          <li><Link href="/case-study-one">Case Study 1</Link></li>
                          <li><Link href="/case-study-two">Case Study 2</Link></li>
                          <li><Link href="/pricing">Pricing</Link></li>
                          <li><Link href="/shop">Shop</Link></li>
                          <li><Link href="/cart">Cart</Link></li>
                          <li><Link href="/checkout">Checkout</Link></li>
                          <li><Link href="/my-account">My Account</Link></li>
                        </ul>
                      </li>
                      <li><Link href="/pricing">Pricing</Link></li>
                      <li><Link href="/contact">Contact</Link></li>
                    </ul>
                  </nav>
                </div>

                <div
                  className="tab-pane fade"
                  id="tab-account"
                  role="tabpanel"
                  aria-labelledby="tab-account"
                >
                  <nav className="mt-15">
                    <ul className="mobile-menu font-heading">
                      <li><Link href="/my-account">My Account</Link></li>
                      <li><Link href="/login">Login</Link></li>
                      <li><Link href="/register">Register</Link></li>
                      <li><Link href="/cart">Shopping Cart</Link></li>
                    </ul>
                  </nav>
                </div>

                <div
                  className="tab-pane fade"
                  id="tab-notification"
                  role="tabpanel"
                  aria-labelledby="tab-notification"
                >
                  <p className="font-sm-bold color-brand-1 mt-30">Recent Posts</p>
                  <div className="notifications-item">
                    <div className="item-notify">
                      <div className="item-info">
                        <p className="color-grey-500 font-xs">
                          <strong className="font-xs-bold">Iori Team</strong>{" "}
                          Published a post “<Link href="/blog">How to build scalable SaaS products</Link>”
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="site-copyright color-grey-400 mt-0">
              <div className="mb-0">
                <span className="color-grey-300 font-md">
                  Copyright &copy; {new Date().getFullYear()} Iori. All rights reserved.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
