"use client";

import { useState } from "react";

export default function TopBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="box-notify bg-brand-1">
      <div className="container position-relative">
        <div className="box-container-sw">
          <div className="box-button-slider">
            <div className="swiper-button-prev-notify">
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
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </div>
            <div className="swiper-button-next-notify">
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
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </div>
          </div>
          <div className="box-swiper">
            <div className="swiper-container swiper-notify">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <span className="d-inline-block font-sm color-brand-2">
                    Subscribe to our newsletter and get 20% off your first order!
                  </span>
                </div>
                <div className="swiper-slide">
                  <span className="d-inline-block font-sm color-brand-2">
                    Iori Multipurpose Startup &amp; SaaS — Built with Next.js for SEO &amp; Speed.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a
        className="btn btn-close"
        onClick={(e) => {
          e.preventDefault();
          setVisible(false);
        }}
        href="#close"
        aria-label="Close notification"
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
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </a>
    </div>
  );
}
