"use client";

import React from "react";
import { str, getImgUrl, getLinkUrl, arr, ArrowRightIcon, SafeImg } from "../utils";

function SignupMiniForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="form-group mb-20">
        <input className="form-control" type="text" placeholder="Full Name" />
      </div>
      <div className="form-group mb-20">
        <input className="form-control" type="email" placeholder="Email Address" />
      </div>
      <div className="form-group mb-20">
        <input className="form-control" type="password" placeholder="Password" />
      </div>
      <div className="form-group">
        <button className="btn btn-brand-1-full font-sm" type="submit">
          Sign up now
        </button>
      </div>
    </form>
  );
}

function JoinEmailForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="d-flex">
      <input className="form-control mr-10" type="email" placeholder="Enter your email" />
      <button className="btn btn-brand-1" type="submit">
        Get Started
      </button>
    </form>
  );
}

export function BannerWidget({
  widgetType,
  settings,
}: {
  widgetType: string;
  settings: Record<string, unknown>;
}) {
  switch (widgetType) {
    case "iori-banner": {
      return (
        <section className="section">
          <div className="banner-1">
            <div className="row align-items-center">
              <h1
                className="banner_title color-brand-1 mb-20 text-anim"
                dangerouslySetInnerHTML={{ __html: str(settings.banner_title) }}
              />
              <div className="row">
                <div className="col-lg-9 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
                  <div
                    className="banner_desc mb-30"
                    dangerouslySetInnerHTML={{ __html: str(settings.banner_desc) }}
                  />
                </div>
              </div>
              <div className="box-button mt-30 wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                <a className="btn btn-brand-1 hover-up" href={getLinkUrl(settings.app_btn_link)}>
                  {str(settings.app_btn)}
                </a>
                <a
                  className="btn btn-default font-sm-bold hover-up"
                  href={getLinkUrl(settings.more_btn_link)}
                >
                  {str(settings.more_btn)}
                  <ArrowRightIcon />
                </a>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-two": {
      const app1 = getImgUrl(settings.banner_two_app_img);
      const app2 = getImgUrl(settings.banner_two_app_img2);
      const bg1 = getImgUrl(settings.banner_two_bg_img);
      const bg2 = getImgUrl(settings.banner_two_bg_img2);
      return (
        <section
          className="section banner-2"
          style={bg2 ? { backgroundImage: `url(${bg2})` } : undefined}
        >
          <div className="banner-1">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-7">
                  <h1 className="color-brand-1 mb-20 text-anim">
                    {str(settings.banner_two_title)}
                  </h1>
                  <div className="row">
                    <div className="col-lg-9 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
                      <p className="banner_two_desc">{str(settings.banner_two_desc)}</p>
                    </div>
                  </div>
                  <div className="mt-30 wow animate__animated animate__fadeInUp" data-wow-delay=".3s">
                    <h5 className="subtitle">{str(settings.banner_two_subtitle)}</h5>
                  </div>
                  <div className="box-button mt-20 wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                    {app1 && (
                      <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.banner_two_app_img_link)}>
                        <img src={app1} alt="iori" />
                      </a>
                    )}
                    {app2 && (
                      <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.banner_two_app_img2_link)}>
                        <img src={app2} alt="iori" />
                      </a>
                    )}
                    <a
                      className="btn btn-default mb-15 pl-10 font-sm-bold hover-up"
                      href={getLinkUrl(settings.banner_two_btn_link)}
                    >
                      {str(settings.banner_two_btn)}
                      <ArrowRightIcon />
                    </a>
                  </div>
                </div>
                <div className="col-lg-5 d-none d-lg-block wow animate__animated animate__fadeIn">
                  {bg1 && <img src={bg1} alt="iori" />}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-three": {
      return (
        <section className="section banner-3">
          <div className="container">
            <div className="banner-1" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
              <div className="row align-items-end">
                <div className="col-lg-6 pt-0 pb-0">
                  <span className="title-line line-48 wow animate__animated animate__fadeInUp" data-wow-delay=".0s">
                    {str(settings.banner_three_subtitle)}
                  </span>
                  <h1 className="banner_three_title color-brand-1 mb-20 mt-15 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
                    {str(settings.banner_three_title)}
                  </h1>
                  <div className="box-button-video wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                    <a
                      className="btn btn-play font-sm-bold popup-youtube color-brand-1 hover-up"
                      href={getLinkUrl(settings.banner_three_play_btn_link)}
                    >
                      {str(settings.banner_three_play_btn_text)}
                    </a>
                  </div>
                  <div className="mt-40 d-flex align-items-end">
                    <div className="img-banner-1 mr-15 wow animate__animated animate__zoomIn" data-wow-delay=".0s">
                      <SafeImg
                        className="w-100"
                        style={{ height: "191px", objectFit: "contain", objectPosition: "left bottom" }}
                        src={settings.banner_three_chart_img1}
                        alt="iori"
                      />
                    </div>
                    <div className="img-banner-2 wow animate__animated animate__zoomIn" data-wow-delay=".2s">
                      <SafeImg
                        className="w-100"
                        style={{ height: "191px", objectFit: "contain", objectPosition: "left bottom" }}
                        src={settings.banner_three_chart_img2}
                        alt="iori"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 d-none d-lg-block position-relative">
                  <div className="box-image-main wow animate__animated animate__fadeIn" data-wow-delay=".0s">
                    <SafeImg className="image-banner-main d-block" src={settings.banner_three_bg_img} alt="iori" />
                  </div>
                  <div className="box-chart">
                    <SafeImg className="image-chart shape-1" src={settings.banner_three_chart_img3} alt="iori" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-four": {
      return (
        <section className="section banner-5">
          <div className="container">
            <div className="mt-65 mb-100">
              <div className="row align-items-end">
                <div className="col-lg-6 mb-20">
                  <span className="title-line wow animate__animated animate__fadeInUp" data-wow-delay=".0s">
                    {str(settings.banner_four_subtitle)}
                  </span>
                  <h2 className="banner_four_title mt-10 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
                    {str(settings.banner_four_title)}
                  </h2>
                </div>
                <div className="col-lg-6 mb-20">
                  <div
                    className="banner_four_top_desc wow animate__animated animate__fadeInUp"
                    data-wow-delay=".4s"
                    dangerouslySetInnerHTML={{ __html: str(settings.banner_four_top_desc) }}
                  />
                </div>
              </div>
              <div className="box-video-banner">
                <div className="image-banner-5 wow animate__animated animate__fadeIn">
                  <SafeImg src={settings.banner_four_bg_img} alt="iori" />
                  <a
                    className="btn btn-play-center popup-youtube"
                    href={getLinkUrl(settings.banner_four_play_btn_link)}
                  />
                </div>
              </div>
              <div className="box-info-video-banner">
                <div className="box-inner-video-banner">
                  <div className="row align-items-start">
                    <div className="col-lg-5">
                      <div
                        className="banner_four_bottom_desc animate__animated animate__fadeIn"
                        data-wow-delay=".0s"
                        dangerouslySetInnerHTML={{ __html: str(settings.banner_four_bottom_desc) }}
                      />
                    </div>
                    <div className="col-lg-7">
                      <div className="row">
                        <div className="col-lg-6 wow animate__animated animate__fadeIn" data-wow-delay=".1s">
                          <div className="card-small card-small-2">
                            <div className="card-image">
                              <a href={getLinkUrl(settings.banner_four_box1_img_link)}>
                                <div className="box-image">
                                  <SafeImg src={settings.banner_four_box1_img} alt="iori" />
                                </div>
                              </a>
                            </div>
                            <div className="card-info">
                              <a href={getLinkUrl(settings.banner_four_box1_title_link)}>
                                <h6 className="banner_four_box1_title color-brand-1 mt-0 mb-10">
                                  {str(settings.banner_four_box1_title)}
                                </h6>
                              </a>
                              <div
                                className="banner_four_box1_desc"
                                dangerouslySetInnerHTML={{ __html: str(settings.banner_four_box1_desc) }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6 wow animate__animated animate__fadeIn" data-wow-delay=".2s">
                          <div className="card-small card-small-2">
                            <div className="card-image">
                              <a href={getLinkUrl(settings.banner_four_box2_img_link)}>
                                <div className="box-image">
                                  <SafeImg src={settings.banner_four_box2_img} alt="iori" />
                                </div>
                              </a>
                            </div>
                            <div className="card-info">
                              <a href={getLinkUrl(settings.banner_four_box2_title_link)}>
                                <h6 className="banner_four_box2_title color-brand-1 mt-0 mb-10">
                                  {str(settings.banner_four_box2_title)}
                                </h6>
                              </a>
                              <div
                                className="banner_four_box2_desc"
                                dangerouslySetInnerHTML={{ __html: str(settings.banner_four_box2_desc) }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-five": {
      const app1 = getImgUrl(settings.banner_five_app_img);
      const app2 = getImgUrl(settings.banner_five_app_img2);
      return (
        <section className="section banner-6">
          <span className="banner_five_top_subtitle title-line line-48 wow animate__animated animate__fadeIn">
            {str(settings.banner_five_top_subtitle)}
          </span>
          <h1
            className="color-brand-1 mb-20 text-anim"
            dangerouslySetInnerHTML={{ __html: str(settings.banner_five_title) }}
          />
          <div className="row">
            <div className="col-lg-9 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
              <p className="banner_five_desc">{str(settings.banner_five_desc)}</p>
            </div>
          </div>
          <div className="mt-30 wow animate__animated animate__fadeInUp" data-wow-delay=".3s">
            <h5 className="subtitle">{str(settings.banner_five_subtitle)}</h5>
          </div>
          <div className="box-button mt-20 wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
            {app1 && (
              <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.banner_five_app_img_link)}>
                <img src={app1} alt="iori" />
              </a>
            )}
            {app2 && (
              <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.banner_five_app_img2_link)}>
                <img src={app2} alt="iori" />
              </a>
            )}
            <a
              className="btn btn-default mb-15 pl-10 font-sm-bold hover-up"
              href={getLinkUrl(settings.banner_five_btn_link)}
            >
              {str(settings.banner_five_btn)}
              <ArrowRightIcon />
            </a>
          </div>
        </section>
      );
    }

    case "iori-banner-six": {
      const authors = arr(settings.banner_six_item_list);
      return (
        <section className="section banner-7">
          <div className="container">
            <div className="box-radius-32 ml-minus-85 mr-minus-85">
              <div className="row align-items-center h-100">
                <div className="col-xl-6">
                  <div className="box-banner-left-home7">
                    <span className="title-line banner_six_subtitle line-48 wow animate__animated animate__fadeInUp">
                      {str(settings.banner_six_subtitle)}
                    </span>
                    <h1 className="banner_six_title mb-20 mt-5 wow animate__animated animate__fadeInUp" data-wow-delay=".1s">
                      {str(settings.banner_six_title)}
                    </h1>
                    <div className="row">
                      <div className="col-lg-10">
                        <div
                          className="banner_six_desc mb-25 wow animate__animated animate__fadeInUp"
                          data-wow-delay=".2s"
                          dangerouslySetInnerHTML={{ __html: str(settings.banner_six_desc) }}
                        />
                      </div>
                    </div>
                    <div className="box-join-now">
                      <div className="box-form-join wow animate__animated animate__fadeInUp" data-wow-delay=".3s">
                        <JoinEmailForm />
                      </div>
                    </div>
                    <div className="box-joined wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                      <div className="box-authors">
                        {authors.map((a, idx) => (
                          <span key={idx} className="item-author">
                            <SafeImg src={a.banner_six_author_thumb} alt="iori" />
                          </span>
                        ))}
                        <span className="item-author">
                          <span className="text-num-author font-md-bold color-brand-1">
                            {str(settings.banner_six_item_author_number)}
                          </span>
                        </span>
                      </div>
                      <span className="join-thousands font-sm color-grey-400 d-inline-block">
                        {str(settings.banner_six_user_text)}{" "}
                        <a
                          className="font-sm-bold color-brand-1"
                          href={getLinkUrl(settings.banner_six_user_platform_link)}
                        >
                          {str(settings.banner_six_user_platform)}
                        </a>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col-xl-6 d-none d-xl-block h-100">
                  <div className="box-banner-7">
                    <div className="banner-7-img-1 scroll-1 wow animate__animated animate__fadeIn" data-wow-delay=".0s">
                      <SafeImg src={settings.banner_six_scroll_img1} alt="iori" />
                      <SafeImg src={settings.banner_six_scroll_img2} alt="iori" />
                      <SafeImg src={settings.banner_six_scroll_img3} alt="iori" />
                    </div>
                    <div className="banner-7-img-2 scroll-2 wow animate__animated animate__fadeIn" data-wow-delay=".4s">
                      <SafeImg src={settings.banner_six_scroll_img4} alt="iori" />
                      <SafeImg src={settings.banner_six_scroll_img5} alt="iori" />
                      <SafeImg src={settings.banner_six_scroll_img6} alt="iori" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-seven": {
      const items = arr(settings.banner_seven_list);
      return (
        <section className="section banner-8 overflow-hidden">
          <div className="asset-1 shape-1"></div>
          <div className="asset-2 shape-2"></div>
          <div className="asset-3 shape-3"></div>
          <div className="asset-4 shape-1"></div>
          <div className="asset-5 shape-2"></div>
          <div className="box-banner-home8">
            <div className="container">
              <div className="row">
                <div className="col-xl-8 col-lg-10 m-auto">
                  <div className="text-center">
                    <span className="banner7_subtitle wow animate__animated animate__fadeInUp">
                      {str(settings.banner_seven_subtitle)}
                    </span>
                    <h1 className="banner7_title mb-25 mt-10 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
                      {str(settings.banner_seven_title)}
                    </h1>
                    <div
                      className="banner7_desc mb-25 wow animate__animated animate__fadeInUp"
                      data-wow-delay=".4s"
                      dangerouslySetInnerHTML={{ __html: str(settings.banner_seven_desc) }}
                    />
                    <div className="text-center wow animate__animated animate__fadeInUp" data-wow-delay=".6s">
                      <a href={getLinkUrl(settings.banner_seven_app_img_link)}>
                        <SafeImg className="mr-10" src={settings.banner_seven_app_img} alt="iori" />
                      </a>
                      <a href={getLinkUrl(settings.banner_seven_app_img2_link)}>
                        <SafeImg src={settings.banner_seven_app_img2} alt="iori" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-80 wow animate__animated animate__fadeIn">
              <div className="box-swiper">
                <div className="swiper-container swiper-group-7-center">
                  <div className="swiper-wrapper">
                    {items.map((item, idx) => (
                      <div key={idx} className="swiper-slide">
                        <div className="card-member-2 mb-30">
                          <div className="card-image">
                            <SafeImg src={item.banner_seven_author_image} alt="iori" />
                          </div>
                          <div className="card-info">
                            <a className="slide_item_title" href={getLinkUrl(item.banner_seven_author_name_link)}>
                              {str(item.banner_seven_author_name)}
                            </a>
                            <div className="d-flex justify-content-between align-items-center">
                              <p className="slide_item_designation">{str(item.banner_seven_author_designation)}</p>
                              <div className="list-socials mt-0">
                                {getImgUrl(item.banner_seven_first_social) && (
                                  <a href={getLinkUrl(item.banner_seven_first_social_link)} className="icon-socials">
                                    <SafeImg src={item.banner_seven_first_social} alt="social" />
                                  </a>
                                )}
                                {getImgUrl(item.banner_seven_second_social) && (
                                  <a href={getLinkUrl(item.banner_seven_second_social_link)} className="icon-socials">
                                    <SafeImg src={item.banner_seven_second_social} alt="social" />
                                  </a>
                                )}
                                {getImgUrl(item.banner_seven_third_social) && (
                                  <a href={getLinkUrl(item.banner_seven_third_social_link)} className="icon-socials">
                                    <SafeImg src={item.banner_seven_third_social} alt="social" />
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="box-button-slider-bottom">
                    <div className="swiper-button-prev-group-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                    </div>
                    <div className="swiper-button-next-group-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-eight": {
      const authors = arr(settings.banner_eight_item_list);
      const ticks = arr(settings.banner_eight_ticket_box_item_list);
      return (
        <section className="section banner-9">
          <div className="box-banner-home9">
            <div className="container position-relative">
              <div className="row align-items-center">
                <div className="col-lg-7 mb-30">
                  <span className="banner_eight_subtitle title-line line-48 wow animate__animated animate__fadeInUp">
                    {str(settings.banner_eight_subtitle)}
                  </span>
                  <h2
                    className="banner_eight_title mb-15 mt-0 wow animate__animated animate__fadeInUp"
                    data-wow-delay=".2s"
                    dangerouslySetInnerHTML={{ __html: str(settings.banner_eight_title) }}
                  />
                  <div
                    className="banner_eight_desc mb-20 wow animate__animated animate__fadeInUp"
                    data-wow-delay=".4s"
                    dangerouslySetInnerHTML={{ __html: str(settings.banner_eight_desc) }}
                  />
                  <div className="mt-10 wow animate__animated animate__fadeInUp" data-wow-delay=".6s">
                    <a
                      className="btn btn-play btn-play-white font-sm-bold popup-youtube"
                      href={getLinkUrl(settings.banner_eight_video_link)}
                    >
                      {str(settings.banner_eight_video_text)}
                    </a>
                  </div>
                </div>
                <div className="col-lg-5 mb-30 wow animate__animated animate__fadeInLeft">
                  <div className="box-joined wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                    <div className="box-authors">
                      {authors.map((a, idx) => (
                        <span key={idx} className="item-author">
                          <SafeImg src={a.banner_eight_author_thumb} alt="iori" />
                        </span>
                      ))}
                      <span className="item-author">
                        <span className="text-num-author font-md-bold color-brand-1">
                          {str(settings.banner_eight_item_author_number)}
                        </span>
                      </span>
                    </div>
                    <span className="join-thousands font-sm color-grey-400 d-inline-block">
                      {str(settings.banner_eight_user_text)}{" "}
                      <a
                        className="font-sm-bold color-brand-1"
                        href={getLinkUrl(settings.banner_eight_user_platform_link)}
                      >
                        {str(settings.banner_eight_user_platform)}
                      </a>
                    </span>
                  </div>
                </div>
              </div>
              <div className="box-image-banner-9 wow animate__animated animate__fadeIn">
                <SafeImg src={settings.banner_eight_bottom_thumb} alt="iori" />
              </div>
              <div className="box-ticks">
                <div className="row">
                  {ticks.map((t, idx) => (
                    <div key={idx} className="col-lg-4 mb-20 wow animate__animated animate__fadeIn">
                      <span
                        className="item-tick"
                        style={{
                          backgroundImage: `url('${getImgUrl(t.banner_eight_ticket_box_thumb)}')`,
                        }}
                      >
                        {str(t.banner_eight_ticket_box_text)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-nine": {
      const items = arr(settings.banner_nine_item_list);
      return (
        <section className="section banner-11">
          <div className="box-banner-home11">
            <div className="box-swiper">
              <div className="swiper-container swiper-group-1">
                <div className="swiper-wrapper">
                  {items.map((item, idx) => (
                    <div key={idx} className="swiper-slide">
                      <div
                        className="banner-slide-11"
                        style={{
                          backgroundImage: `url('${getImgUrl(item.banner_nine_bg_img)}')`,
                        }}
                      >
                        <div className="banner-abs">
                          <div className="container">
                            <div className="row">
                              <div className="col-xl-5 col-lg-6 col-md-8 col-sm-10 col-12">
                                <div className="box-info-banner11">
                                  <h2 className="banner_title mb-30 wow animate__animated animate__fadeInUp">
                                    {str(item.banner_nine_title)}
                                  </h2>
                                  <div
                                    className="banner_desc wow animate__animated animate__fadeIn"
                                    data-wow-delay=".2s"
                                    dangerouslySetInnerHTML={{ __html: str(item.banner_nine_desc) }}
                                  />
                                  <div className="mt-30 d-flex wow animate__animated animate__fadeIn" data-wow-delay=".4s">
                                    <a href={getLinkUrl(item.banner_nine_app_img_link)}>
                                      <SafeImg className="mr-10" src={item.banner_nine_app_img} alt="iori" />
                                    </a>
                                    <a href={getLinkUrl(item.banner_nine_app_img2_link)}>
                                      <SafeImg src={item.banner_nine_app_img2} alt="iori" />
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="swiper-pagination swiper-pagination-group-11"></div>
          </div>
        </section>
      );
    }

    case "iori-banner-ten": {
      return (
        <section className="section banner-12">
          <div className="asset-1 shape-1"></div>
          <div className="asset-2 shape-2"></div>
          <div className="asset-3 shape-3"></div>
          <div className="asset-4 shape-1"></div>
          <div className="asset-5 shape-2"></div>
          <div className="container text-center">
            <div className="row mt-150">
              <div className="col-xl-8 col-lg-10 m-auto">
                <span className="banner10_subtitle wow animate__animated animate__fadeIn">
                  {str(settings.banner_ten_subtitle)}
                </span>
                <h1 className="banner10_title mb-25 mt-10 wow animate__animated animate__fadeIn" data-wow-delay=".2s">
                  {str(settings.banner_ten_title)}
                </h1>
                <div
                  className="banner10_desc mb-25 wow animate__animated animate__fadeIn"
                  data-wow-delay=".4s"
                  dangerouslySetInnerHTML={{ __html: str(settings.banner_ten_desc) }}
                />
                <div className="wow animate__animated animate__fadeIn" data-wow-delay=".6s">
                  <a href={getLinkUrl(settings.banner_ten_app_img_link)}>
                    <SafeImg className="mr-10" src={settings.banner_ten_app_img} alt="iori" />
                  </a>
                  <a href={getLinkUrl(settings.banner_ten_app_img2_link)}>
                    <SafeImg src={settings.banner_ten_app_img2} alt="iori" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-eleven": {
      return (
        <section className="section">
          <div className="container">
            <div className="scrollbar shape-1"></div>
            <div className="banner-1">
              <div className="row align-items-center">
                <div className="col-lg-7">
                  <span className="title-line subtitle line-48 wow animate__animated animate__fadeInUp">
                    {str(settings.banner_eleven_subtitle)}
                  </span>
                  <h1
                    className="title mb-20 mt-1 wow animate__animated animate__fadeInUp"
                    data-wow-delay=".2s"
                    dangerouslySetInnerHTML={{ __html: str(settings.banner_eleven_title) }}
                  />
                  <div className="row">
                    <div className="col-lg-9 wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                      <div
                        className="desc"
                        dangerouslySetInnerHTML={{ __html: str(settings.banner_eleven_desc) }}
                      />
                    </div>
                  </div>
                  <div className="mt-30 wow animate__animated animate__fadeInUp">
                    <h5 className="color-brand-1">{str(settings.banner_eleven_btn_top_text)}</h5>
                  </div>
                  <div className="box-button mt-20 wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                    <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.banner_eleven_app_img_link)}>
                      <SafeImg src={settings.banner_eleven_app_img} alt="iori" />
                    </a>
                    <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.banner_eleven_app_img2_link)}>
                      <SafeImg src={settings.banner_eleven_app_img2} alt="iori" />
                    </a>
                    <a
                      className="btn btn-default mb-15 pl-10 font-sm-bold hover-up"
                      href={getLinkUrl(settings.banner_eleven_btn_link)}
                    >
                      {str(settings.banner_eleven_btn)}
                      <ArrowRightIcon />
                    </a>
                  </div>
                </div>
                <div className="col-lg-5 text-start position-relative wow animate__animated animate__fadeIn">
                  <span className="arrow-down-banner shape-1"></span>
                  <span className="arrow-right-banner shape-2"></span>
                  <div className="box-signup">
                    <h4 className="title mb-30">{str(settings.banner_eleven_form_title)}</h4>
                    <SignupMiniForm />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-twelve": {
      return (
        <section className="section">
          <div className="container">
            <div className="box-radius-32-style-2">
              <div className="row align-items-center">
                <div className="col-lg-7">
                  <span className="title-line subtitle line-48 wow animate__animated animate__fadeInUp">
                    {str(settings.banner_twelve_subtitle)}
                  </span>
                  <h1 className="title mb-20 mt-1 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
                    {str(settings.banner_twelve_title)}
                  </h1>
                  <div className="row">
                    <div className="col-lg-9 wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                      <div
                        className="desc"
                        dangerouslySetInnerHTML={{ __html: str(settings.banner_twelve_desc) }}
                      />
                    </div>
                  </div>
                  <div className="mt-30 wow animate__animated animate__fadeInUp">
                    <h5 className="color-brand-1">{str(settings.banner_twelve_btn_top_text)}</h5>
                  </div>
                  <div className="box-button mt-20 wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
                    <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.banner_twelve_app_img_link)}>
                      <SafeImg src={settings.banner_twelve_app_img} alt="iori" />
                    </a>
                    <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.banner_twelve_app_img2_link)}>
                      <SafeImg src={settings.banner_twelve_app_img2} alt="iori" />
                    </a>
                    <a
                      className="btn btn-default mb-15 pl-10 font-sm-bold hover-up"
                      href={getLinkUrl(settings.banner_twelve_btn_link)}
                    >
                      {str(settings.banner_twelve_btn)}
                      <ArrowRightIcon />
                    </a>
                  </div>
                </div>
                <div className="col-lg-5 text-start position-relative wow animate__animated animate__fadeIn">
                  <span className="arrow-down-banner shape-1"></span>
                  <span className="arrow-right-banner shape-2"></span>
                  <div className="box-signup">
                    <h4 className="form-title mb-30">{str(settings.banner_twelve_form_title)}</h4>
                    <SignupMiniForm />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-banner-thirteen": {
      return (
        <div className="section pt-40 content-term">
          <div className="box-bg-term"></div>
          <div className="container">
            <div className="breadcrumbs">
              <ul>
                <li>
                  <a href={getLinkUrl(settings.banner_thirteen_breadcrumb_item1_link, "/")}>
                    <svg className="w-6 h-6 icon-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    {str(settings.banner_thirteen_breadcrumb_item1)}
                  </a>
                </li>
                <li>
                  <a href={getLinkUrl(settings.banner_thirteen_breadcrumb_item2_link)}>
                    {str(settings.banner_thirteen_breadcrumb_item2)}
                  </a>
                </li>
              </ul>
            </div>
            <div className="content-main mt-50">
              <div className="text-center">
                <h2 className="title mb-10">{str(settings.banner_thirteen_title)}</h2>
                <div
                  className="desc"
                  dangerouslySetInnerHTML={{ __html: str(settings.banner_thirteen_desc) }}
                />
                <div className="box-image-head mt-50 mb-50">
                  <SafeImg className="bd-rd8" src={settings.banner_thirteen_img} alt="iori" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case "iori-banner-fourteen": {
      return (
        <section className="section banner-contact">
          <div className="container">
            <div className="banner-1">
              <div className="row align-items-center">
                <div className="col-lg-7">
                  <span className="title-line line-48 wow animate__animated animate__fadeIn">
                    {str(settings.banner_fourteen_top_title)}
                  </span>
                  <h1
                    className="title mb-20 mt-10 wow animate__animated animate__fadeIn"
                    data-wow-delay=".2s"
                    dangerouslySetInnerHTML={{ __html: str(settings.banner_fourteen_title) }}
                  />
                  <div className="row">
                    <div className="col-lg-9">
                      <div
                        className="desc wow animate__animated animate__fadeIn"
                        data-wow-delay=".4s"
                        dangerouslySetInnerHTML={{ __html: str(settings.banner_fourteen_desc) }}
                      />
                    </div>
                  </div>
                  <div className="mt-30 wow animate__animated animate__fadeIn" data-wow-delay=".6s">
                    <h5 className="app_title">{str(settings.banner_fourteen_app_title)}</h5>
                  </div>
                  <div className="box-button mt-20">
                    <a href={getLinkUrl(settings.banner_fourteen_app_img_link)} className="btn-app mb-15 hover-up">
                      <SafeImg src={settings.banner_fourteen_app_img} alt="iori" />
                    </a>
                    <a href={getLinkUrl(settings.banner_fourteen_app_img2_link)} className="btn-app mb-15 hover-up">
                      <SafeImg src={settings.banner_fourteen_app_img2} alt="iori" />
                    </a>
                    <a href="/contact" className="btn btn-default mb-15 pl-10 font-sm-bold hover-up">
                      {str(settings.banner_fourteen_btn)}
                      <ArrowRightIcon />
                    </a>
                  </div>
                </div>
                <div className="col-lg-5 d-none d-lg-block">
                  <div className="box-banner-contact">
                    <SafeImg src={settings.banner_fourteen_bg_img} alt="iori" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-service-banner": {
      const bgImg = getImgUrl(
        settings.service_banner_bg_img || settings.service_banner_img || settings.image
      );
      return (
        <section className="section banner-service bg-grey-60 position-relative">
          <div className="box-banner-abs">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-xxl-6 col-xl-7 col-lg-12">
                  <div className="box-banner-service">
                    <h2 className="color-brand-1 mb-20 wow animate__animated animate__fadeInUp">
                      {str(settings.service_banner_title || settings.title)}
                    </h2>
                    <div
                      className="font-md color-grey-500 wow animate__animated animate__fadeInUp"
                      data-wow-delay=".2s"
                      dangerouslySetInnerHTML={{
                        __html: str(settings.service_banner_desc || settings.desc),
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row m-0">
            <div className="col-xxl-6 col-xl-6 col-lg-6"></div>
            <div className="col-xxl-6 col-xl-6 col-lg-6 pr-0">
              <div className="d-none d-xxl-block pl-70">
                <div className="img-reveal">
                  <SafeImg className="w-100 d-block rounded-0" src={bgImg} alt="iori" />
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    default:
      return null;
  }
}
