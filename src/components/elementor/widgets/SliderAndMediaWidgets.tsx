"use client";

import React from "react";
import { str, getImgUrl, getLinkUrl, arr, ArrowRightIcon , SafeImg } from "../utils";

export function SliderAndMediaWidget({
  widgetType,
  settings,
}: {
  widgetType: string;
  settings: Record<string, unknown>;
}) {
  switch (widgetType) {
    case "iori-brand-slider": {
      const carousel = arr(settings.carousel);
      return (
        <section className="section">
          <div className="box-radius-bottom">
            <div className="container">
              <div className="brand_content text-center">
                <h3 className="brand_title color-brand-1 mb-15 wow animate__animated animate__fadeInUp">
                  {str(settings.brand_title)}
                </h3>
                <div
                  className="brand_desc wow animate__animated animate__fadeInUp"
                  dangerouslySetInnerHTML={{ __html: str(settings.brand_desc) }}
                />
              </div>
              <div className="mt-30 wow animate__animated animate__fadeInUp">
                <div className="box-swiper">
                  <div className="swiper-container swiper-group-8">
                    <div className="swiper-wrapper">
                      {carousel.map((item, idx) => {
                        const imgSrc = getImgUrl(item);
                        if (!imgSrc) return null;
                        return (
                          <div key={idx} className="swiper-slide">
                            <img src={imgSrc} alt="iori" />
                          </div>
                        );
                      })}
                    </div>
                    <div className="swiper-pagination swiper-pagination-group-8"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-brand":
    case "iori-brand-two": {
      const list = arr(
        settings.brand_item_list || settings.brand_list || settings.carousel || settings.list
      );
      const title = str(settings.brand_title);
      const partnersList = (
        <ul className="list-partners mb-0 wow animate__animated animate__fadeInUp">
          {list.map((item, idx) => {
            const src = getImgUrl(item.brand_img || item.image || item);
            if (!src) return null;
            return (
              <li key={idx}>
                <img src={src} alt="iori" />
              </li>
            );
          })}
        </ul>
      );

      if (!title) {
        return (
          <div className="section" style={{ padding: "65px 0" }}>
            <div className="container">{partnersList}</div>
          </div>
        );
      }

      return (
        <div className="section">
          <div className="box-radius-logo">
            <div className="text-center">
              <p className="brand_title wow animate__animated animate__fadeInUp">{title}</p>
            </div>
            <div>{partnersList}</div>
          </div>
        </div>
      );
    }

    case "iori-gallery":
    case "iori-gallery-two":
    case "iori-gallery-three":
    case "iori-gallery-four":
    case "iori-gallery-five": {
      const style = str(settings.gallery_pre_style, "style1");
      const mainImg = getImgUrl(settings.box_image_main || settings.gallery_img_1 || settings.image1);
      const rightImg = getImgUrl(settings.box_image_right || settings.gallery_img_2 || settings.image2);
      const leftImg = getImgUrl(settings.box_image_left || settings.gallery_img_3 || settings.image3);
      const items = arr(settings.gallery_list || settings.gallery_item_list || settings.carousel || settings.list);

      if (items.length > 0) {
        return (
          <div className="box-images-project wow animate__animated animate__fadeIn">
            <div className="row">
              {items.map((item, idx) => {
                const src = getImgUrl(item.gallery_img || item.image || item);
                if (!src) return null;
                return (
                  <div key={idx} className="col-lg-4 col-md-6 mb-20">
                    <img className="bd-rd8 w-100" src={src} alt="iori" />
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      if (style === "style2") {
        return (
          <div className="box-images-project">
            <div className="box-images wow animate__animated animate__fadeIn">
              {mainImg && <img className="img-main-2" src={mainImg} alt="iori" />}
              {rightImg && (
                <div className="shape-1 image-4">
                  <img src={rightImg} alt="iori" />
                </div>
              )}
              {leftImg && (
                <div className="shape-2 image-5">
                  <img src={leftImg} alt="iori" />
                </div>
              )}
            </div>
          </div>
        );
      }

      return (
        <div className="box-images-project">
          <div className="box-images mt-50">
            {mainImg && <img className="img-main-2" src={mainImg} alt="iori" />}
            {rightImg && (
              <div className="image-2 shape-3">
                <img src={rightImg} alt="iori" />
              </div>
            )}
            {leftImg && (
              <div className="image-3 shape-1">
                <img src={leftImg} alt="iori" />
              </div>
            )}
          </div>
        </div>
      );
    }

    case "iori-slider":
    case "iori-slider-two":
    case "iori-slider-three":
    case "iori-slider-four": {
      const slides = arr(settings.slider_list || settings.list || settings.carousel);
      return (
        <div className="box-swiper wow animate__animated animate__fadeIn">
          <div className="swiper-container swiper-group-3">
            <div className="swiper-wrapper">
              {slides.map((item, idx) => (
                <div key={idx} className="swiper-slide">
                  <div className="card-offer hover-up">
                    {getImgUrl(item.slider_img || item.image || item) && (
                      <div className="card-image">
                        <SafeImg src={item.slider_img || item.image || item} alt="iori" />
                      </div>
                    )}
                    {(str(item.title) || str(item.desc)) && (
                      <div className="card-info">
                        {str(item.title) && <h5 className="color-brand-1 mb-10">{str(item.title)}</h5>}
                        {str(item.desc) && <p className="font-md color-grey-500">{str(item.desc)}</p>}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination swiper-pagination-group-3"></div>
          </div>
        </div>
      );
    }

    case "iori-testimonial-two": {
      const authorImgLink = getLinkUrl(settings.testimonial_two_author_img_link);
      const authorTitleLink = getLinkUrl(settings.testimonial_two_author_title_link);
      const authorTitle = str(settings.testimonial_two_author_title);
      const dept = str(settings.testimonial_two_author_department);
      const descHtml = str(settings.testimonial_two_desc);
      const ratingCount = parseInt(str(settings.testimonial_two_rating, "5"), 10) || 5;
      const starUrl = getImgUrl(settings.testimonial_two_rating_star);

      return (
        <div className="card-testimonial-list">
          <div className="d-flex align-items-center">
            <div className="box-author mb-10">
              <a href={authorImgLink}>
                <SafeImg src={settings.testimonial_two_author_img} alt={authorTitle || "iori"} />
              </a>
              <div className="author-info">
                <a href={authorTitleLink}>
                  <span className="author-name font-md-bold color-brand-1">{authorTitle}</span>
                </a>
                <span className="department font-xs color-grey-500">{dept}</span>
              </div>
            </div>
            {starUrl && (
              <div className="rating text-end">
                {Array.from({ length: ratingCount }).map((_, i) => (
                  <img key={i} src={starUrl} alt="star" />
                ))}
              </div>
            )}
          </div>
          <div className="desc" dangerouslySetInnerHTML={{ __html: descHtml }} />
        </div>
      );
    }

    case "iori-testimonial":
    case "iori-testimonial-three":
    case "iori-testimonial-four": {
      const items = arr(settings.testimonial_list || settings.list);
      const topTitle = str(settings.testimonial_top_title);
      const topDesc = str(settings.testimonial_top_desc);
      const topBtn = str(settings.testimonial_top_btn);
      const topBtnLink = getLinkUrl(settings.testimonial_top_btn_link);

      return (
        <section className="section">
          <div className="container">
            {(topTitle || topDesc) && (
              <div className="row align-items-end mb-40">
                <div className="col-lg-8 col-md-8">
                  {topTitle && (
                    <h2 className="color-brand-1 mb-20 mt-0 wow animate__animated animate__fadeInUp">
                      {topTitle}
                    </h2>
                  )}
                  {topDesc && (
                    <div
                      className="font-lg color-grey-500 wow animate__animated animate__fadeInUp"
                      dangerouslySetInnerHTML={{ __html: topDesc }}
                    />
                  )}
                </div>
                {topBtn && (
                  <div className="col-lg-4 col-md-4 text-md-end text-start">
                    <a className="btn btn-default font-sm-bold pl-0" href={topBtnLink}>
                      {topBtn}
                      <ArrowRightIcon />
                    </a>
                  </div>
                )}
              </div>
            )}
            <div className="box-swiper wow animate__animated animate__fadeInUp">
              <div className="swiper-container swiper-group-3">
                <div className="swiper-wrapper">
                  {items.map((item, idx) => {
                    const authorImg = getImgUrl(
                      item.testimonial_author_img || item.testimonial_img || item.image
                    );
                    const authorLink = getLinkUrl(
                      item.testimonial_author_img_link || item.testimonial_author_title_link || item.link
                    );
                    const authorName = str(
                      item.testimonial_author_title || item.testimonial_name || item.name || item.title
                    );
                    const authorDept = str(
                      item.testimonial_author_department ||
                        item.testimonial_designation ||
                        item.designation ||
                        item.subtitle
                    );
                    const descHtml = str(item.testimonial_desc || item.desc);
                    const dateText = str(item.testimonial_date);
                    const starImg = getImgUrl(item.testimonial_rating_star);

                    return (
                      <div key={idx} className="swiper-slide">
                        <div className="card-testimonial-grid">
                          <div className="box-author mb-10">
                            {authorImg && (
                              <a href={authorLink}>
                                <img src={authorImg} alt={authorName || "iori"} />
                              </a>
                            )}
                            <div className="author-info">
                              <a href={authorLink}>
                                <span className="font-md-bold color-brand-1 author-name">
                                  {authorName}
                                </span>
                              </a>
                              <span className="font-xs color-grey-500 department">
                                {authorDept}
                              </span>
                            </div>
                          </div>
                          <div
                            className="font-md color-grey-500"
                            dangerouslySetInnerHTML={{ __html: descHtml }}
                          />
                          {(dateText || starImg) && (
                            <div
                              className="card-bottom-info mt-20 pt-15 d-flex justify-content-between align-items-center"
                              style={{ borderTop: "1px solid #E0E6F7" }}
                            >
                              {dateText && <span className="font-xs color-grey-400">{dateText}</span>}
                              {starImg && (
                                <div className="rating">
                                  <img src={starImg} alt="rating" />
                                  <img src={starImg} alt="rating" />
                                  <img src={starImg} alt="rating" />
                                  <img src={starImg} alt="rating" />
                                  <img src={starImg} alt="rating" />
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="swiper-pagination swiper-pagination-group-3"></div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-testimonial-five": {
      const authorImg = getImgUrl(
        settings.testimonial_five_author_img || settings.testimonial_five_img || settings.image
      );
      const authorImgLink = getLinkUrl(settings.testimonial_five_author_img_link);
      const authorTitle = str(
        settings.testimonial_five_author_title ||
          settings.testimonial_five_name ||
          settings.name ||
          settings.title
      );
      const authorTitleLink = getLinkUrl(settings.testimonial_five_author_title_link);
      const dept = str(
        settings.testimonial_five_author_department ||
          settings.testimonial_five_designation ||
          settings.designation
      );
      const descHtml = str(settings.testimonial_five_desc || settings.desc);
      const dateStr = str(settings.testimonial_five_date);
      const starUrl = getImgUrl(settings.testimonial_five_rating_star);
      const ratingCount = parseInt(str(settings.testimonial_five_rating, "5"), 10) || 5;

      return (
        <div className="box-testimonial-2">
          <div className="wow animate__animated animate__fadeIn">
            <div className="card-testimonial-grid">
              <div className="box-author mb-10">
                {authorImg && (
                  <a href={authorImgLink}>
                    <img src={authorImg} alt={authorTitle || "iori"} />
                  </a>
                )}
                <div className="author-info">
                  <a href={authorTitleLink}>
                    <span className="author-name font-md-bold color-brand-1">{authorTitle}</span>
                  </a>
                  <span className="department font-xs color-grey-500">{dept}</span>
                </div>
              </div>
              <div
                className="testimonial_five_desc font-md color-grey-500"
                dangerouslySetInnerHTML={{ __html: descHtml }}
              />
              {(dateStr || starUrl) && (
                <div
                  className="card-bottom-info mt-20 pt-15 d-flex justify-content-between align-items-center"
                  style={{ borderTop: "1px solid #E0E6F7" }}
                >
                  <span className="date-post font-xs color-grey-400">{dateStr}</span>
                  {starUrl && (
                    <div className="rating text-end">
                      {Array.from({ length: ratingCount }).map((_, i) => (
                        <img key={i} src={starUrl} alt="star" />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case "iori-reviews": {
      const items = arr(settings.reviews_list || settings.list);
      return (
        <div className="row">
          {items.map((item, idx) => (
            <div key={idx} className="col-lg-4 col-md-6 mb-30">
              <div className="card-testimonial-grid">
                <p className="font-md color-grey-500">{str(item.desc)}</p>
                <h6 className="color-brand-1 mt-15">{str(item.name || item.title)}</h6>
              </div>
            </div>
          ))}
        </div>
      );
    }

    default:
      return null;
  }
}
