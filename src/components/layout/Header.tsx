"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="header sticky-bar">
      <div className="container">
        <div className="main-header">
          <div className="header-left">
            <div className="header-logo">
              <Link className="d-flex" href="/">
                <img alt="Iori" src="/assets/imgs/template/logo.svg" />
              </Link>
            </div>
            <div className="header-nav">
              <nav className="nav-main-menu d-none d-xl-block">
                <ul className="main-menu">
                  <li className="has-children">
                    <Link className="active" href="/">
                      Home
                    </Link>
                    <ul className="sub-menu two-col">
                      <li>
                        <Link href="/">Homepage - 1</Link>
                      </li>
                      <li>
                        <Link href="/homepage-2">Homepage - 2</Link>
                      </li>
                      <li>
                        <Link href="/homepage-3">Homepage - 3</Link>
                      </li>
                      <li>
                        <Link href="/homepage-4">Homepage - 4</Link>
                      </li>
                      <li>
                        <Link href="/homepage-5">Homepage - 5</Link>
                      </li>
                      <li>
                        <Link href="/homepage-6">Homepage - 6</Link>
                      </li>
                      <li>
                        <Link href="/homepage-7">Homepage - 7</Link>
                      </li>
                      <li>
                        <Link href="/homepage-8">Homepage - 8</Link>
                      </li>
                      <li>
                        <Link href="/homepage-9">Homepage - 9</Link>
                      </li>
                      <li>
                        <Link href="/homepage-10">Homepage - 10</Link>
                      </li>
                      <li>
                        <Link href="/homepage-11">Homepage - 11</Link>
                      </li>
                      <li>
                        <Link href="/homepage-12">Homepage - 12</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="has-children">
                    <Link href="/about-us">Company</Link>
                    <ul className="sub-menu">
                      <li>
                        <Link href="/about-us">About Us</Link>
                      </li>
                      <li>
                        <Link href="/our-services">Our Services</Link>
                      </li>
                      <li>
                        <Link href="/team">Meet Our Team</Link>
                      </li>
                      <li>
                        <Link href="/help-center">Help Center</Link>
                      </li>
                      <li>
                        <Link href="/terms-conditions">Terms &amp; Conditions</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="has-children">
                    <Link href="/job-listing">Career</Link>
                    <ul className="sub-menu">
                      <li>
                        <Link href="/job-listing">Career Listing</Link>
                      </li>
                      <li>
                        <Link href="/job-details">Job Details</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="has-children">
                    <Link href="/blog">Blog</Link>
                    <ul className="sub-menu">
                      <li>
                        <Link href="/blog">Blog Grid</Link>
                      </li>
                      <li>
                        <Link href="/blog-listing-1">Blog Listing 1</Link>
                      </li>
                      <li>
                        <Link href="/blog-listing-2">Blog Listing 2</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="has-children">
                    <Link href="/portfolio">Pages</Link>
                    <ul className="sub-menu">
                      <li>
                        <Link href="/portfolio">Portfolio</Link>
                      </li>
                      <li>
                        <Link href="/case-study-one">Case Study 1</Link>
                      </li>
                      <li>
                        <Link href="/case-study-two">Case Study 2</Link>
                      </li>
                      <li>
                        <Link href="/pricing">Pricing</Link>
                      </li>
                      <li>
                        <Link href="/shop">Shop</Link>
                      </li>
                      <li>
                        <Link href="/cart">Cart</Link>
                      </li>
                      <li>
                        <Link href="/checkout">Checkout</Link>
                      </li>
                      <li>
                        <Link href="/my-account">My Account</Link>
                      </li>
                      <li>
                        <Link href="/login">Login</Link>
                      </li>
                      <li>
                        <Link href="/register">Register</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link href="/pricing">Pricing</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </nav>
              <div className="burger-icon burger-icon-white">
                <span className="burger-icon-top"></span>
                <span className="burger-icon-mid"></span>
                <span className="burger-icon-bottom"></span>
              </div>
            </div>
            <div className="header-right">
              <div className="d-inline-block box-search-top">
                <div
                  className={`form-search-top${searchOpen ? " d-block" : ""}`}
                >
                  <form action="/blog" method="get">
                    <input
                      className="input-search"
                      name="s"
                      type="text"
                      placeholder="Search..."
                    />
                    <button className="btn btn-search" type="submit">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </button>
                  </form>
                </div>
                <span
                  className="font-lg icon-list search-post"
                  onClick={() => setSearchOpen((prev) => !prev)}
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </span>
              </div>
              <div className="d-none d-sm-inline-block">
                <Link className="btn btn-brand-1 hover-up" href="/contact">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
