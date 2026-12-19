"use client";

import React from "react";
import { str, getImgUrl, getLinkUrl, arr, ArrowRightIcon, CheckIcon , SafeImg } from "../utils";

export function ContentWidget({
  widgetType,
  settings,
}: {
  widgetType: string;
  settings: Record<string, unknown>;
}) {
  switch (widgetType) {
    case "iori-top-content": {
      return (
        <section className="section">
          <div className="row align-items-end">
            <div className="col-lg-8 col-md-8 top_content_wrap">
              <h2 className="top_content_title color-brand-1 mb-20 mt-0 wow animate__animated animate__fadeInUp">
                {str(settings.top_content_title)}
              </h2>
              <div
                className="top_content_desc wow animate__animated animate__fadeInUp"
                data-wow-delay=".02s"
                dangerouslySetInnerHTML={{ __html: str(settings.top_content_desc) }}
              />
            </div>
            <div className="col-lg-4 col-md-4 text-md-end text-start">
              <a
                href={getLinkUrl(settings.top_content_btn_link)}
                className="btn btn-default font-sm-bold pl-0 wow animate__animated animate__fadeInUp"
                data-wow-delay=".04s"
              >
                {str(settings.top_content_btn)}
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </section>
      );
    }

    case "iori-sub-title": {
      return (
        <div className="section-title">
          <div className="title-line subtitle mb-10 wow animate__animated animate__fadeInUp">
            {str(settings.subtitle_text)}
          </div>
        </div>
      );
    }

    case "iori-section-title": {
      return (
        <h3 className="title title-line-right">
          {str(settings.section_title_text)}
        </h3>
      );
    }

    case "iori-content": {
      const items = arr(settings.content_item_list);
      const cat = str(settings.content_category);
      const titleSize = Number(
        (settings.content_title_typography_font_size as { size?: number | string } | undefined)?.size || 0
      );
      const TitleTag = titleSize >= 44 ? "h2" : "h3";
      return (
        <div className="project-revert">
          {cat && (
            <span className="btn btn-tag wow animate__animated animate__fadeInUp">
              {cat}
            </span>
          )}
          <TitleTag className="color-brand-1 mt-10 mb-15 wow animate__animated animate__fadeInUp">
            {str(settings.content_title)}
          </TitleTag>
          <div
            className="desc wow animate__animated animate__fadeInUp"
            dangerouslySetInnerHTML={{ __html: str(settings.content_desc) }}
          />
          <div className="mt-20 wow animate__animated animate__fadeInUp">
            <ul className="list-ticks mb-0">
              {items.map((item, idx) => (
                <li key={idx}>
                  <CheckIcon className={`w-6 h-6 icon-16 ${str(item.content_item_icon)}`} />
                  <span dangerouslySetInnerHTML={{ __html: str(item.content_item_text) }} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    }

    case "iori-content-two": {
      const items = arr(settings.content_two_list);
      return (
        <>
          {items.map((item, idx) => (
            <div key={idx} className="item-number hover-up">
              <div className="num-ele">{str(item.content_two_number)}</div>
              <div className="info-num">
                <h5 className="content_title color-brand-1 mb-15 mt-0">{str(item.content_two_title)}</h5>
                <div
                  className="content_desc mb-0"
                  dangerouslySetInnerHTML={{ __html: str(item.content_two_desc) }}
                />
              </div>
            </div>
          ))}
        </>
      );
    }

    case "iori-content-box": {
      return (
        <ul className="list-core-value list-core-value-white">
          <li className="wow animate__animated animate__fadeIn">
            <span className="ticked"></span>
            <h5 className="title">{str(settings.content_box_title)}</h5>
            <div className="content-desc">
              <div
                className="desc"
                dangerouslySetInnerHTML={{ __html: str(settings.content_box_desc) }}
              />
            </div>
          </li>
        </ul>
      );
    }

    case "iori-content-box-two": {
      return (
        <div className="box-core-value">
          <div className="shape-left shape-1"></div>
          <h3 className="title mb-15 wow animate__animated animate__fadeIn">
            {str(settings.content_box_two_title)}
          </h3>
          <div
            className="desc wow animate__animated animate__fadeIn"
            dangerouslySetInnerHTML={{ __html: str(settings.content_box_two_desc) }}
          />
        </div>
      );
    }

    case "iori-content-box-three": {
      const rating = parseInt(str(settings.content_box_three_rating, "5"), 10) || 5;
      const starUrl = getImgUrl(settings.content_box_three_rating_star);
      return (
        <div className="box-author wow animate__animated animate__fadeIn" data-wow-delay=".6s">
          <a href={getLinkUrl(settings.content_box_three_img_link)}>
            <SafeImg src={settings.content_box_three_img} alt="iori" />
          </a>
          <div className="author-info">
            <a href={getLinkUrl(settings.content_box_three_title_link)}>
              <span className="author-name">{str(settings.content_box_three_title)}</span>
            </a>
            <div className="rating d-inline-block">
              {starUrl &&
                Array.from({ length: rating }).map((_, i) => (
                  <img key={i} src={starUrl} alt="star" />
                ))}
            </div>
          </div>
        </div>
      );
    }

    case "iori-content-item": {
      const items = arr(settings.content_item_lists || settings.list);
      return (
        <div className="box-list-items">
          {items.map((item, idx) => (
            <div key={idx} className="item-list mb-15">
              <h5 className="color-brand-1 mb-5">{str(item.title)}</h5>
              <p className="font-md color-grey-500">{str(item.desc)}</p>
            </div>
          ))}
        </div>
      );
    }

    case "iori-animated-image": {
      const animImg = getImgUrl(settings.animated_image);
      if (!animImg) return null;
      return (
        <div className="anim-img-wrap img-reveal">
          <img className="d-block" src={animImg} alt="iori" />
        </div>
      );
    }

    case "iori-video-popup": {
      return (
        <div className="box-button-video wow animate__animated animate__fadeInUp" data-wow-delay=".3s">
          <a
            className="btn btn-play font-sm-bold popup-youtube hover-up"
            href={getLinkUrl(settings.video_link)}
          >
            {str(settings.video_text)}
          </a>
        </div>
      );
    }

    case "iori-video-popup-two": {
      const link = getLinkUrl(settings.video_popup_two_link || settings.video_link);
      return (
        <div className="item-video wow animate__animated animate__fadeIn">
          <a className="btn btn-play-center popup-youtube" href={link} />
          <SafeImg
            className="bd-rd4"
            src={settings.video_popup_two_img || settings.image}
            alt="iori"
          />
        </div>
      );
    }

    case "iori-button": {
      const title = str(settings.button_title || settings.button_text || settings.btn_text || "Learn More");
      const link = getLinkUrl(settings.button_link || settings.btn_link);
      return (
        <div className="default-btn">
          <a href={link} className="btn btn-default pl-0">
            {title}
            <ArrowRightIcon />
          </a>
        </div>
      );
    }

    case "iori-button-group": {
      const appTitle = str(settings.button_group_app_btn_title);
      const learnTitle = str(settings.button_group_learn_btn_title || settings.button_group_btn);
      if (appTitle || learnTitle) {
        return (
          <div className="box-button text-center wow animate__animated animate__fadeInUp">
            {appTitle && (
              <a
                className="btn btn-brand-1 hover-up"
                href={getLinkUrl(settings.button_group_app_btn_link)}
              >
                {appTitle}
              </a>
            )}
            {learnTitle && (
              <a
                className="btn btn-default laern_more_btn hover-up"
                href={getLinkUrl(settings.button_group_learn_btn_link || settings.button_group_btn_link)}
              >
                {learnTitle}
                <ArrowRightIcon />
              </a>
            )}
          </div>
        );
      }
      const app1 = getImgUrl(settings.button_group_app_img || settings.app_img);
      const app2 = getImgUrl(settings.button_group_app_img2 || settings.app_img2);
      return (
        <div className="box-button mt-20 wow animate__animated animate__fadeInUp">
          {app1 && (
            <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.button_group_app_link)}>
              <img src={app1} alt="iori" />
            </a>
          )}
          {app2 && (
            <a className="btn-app mb-15 hover-up" href={getLinkUrl(settings.button_group_app_link2)}>
              <img src={app2} alt="iori" />
            </a>
          )}
        </div>
      );
    }

    case "iori-button-group-three": {
      return (
        <div className="box-button text-left wow animate__animated animate__fadeInUp">
          <a
            className="btn btn-brand-1 hover-up"
            href={getLinkUrl(settings.button_group_three_app_btn_link)}
          >
            {str(settings.button_group_three_app_btn_title)}
          </a>
          <a
            className="btn btn-default laern_more_btn hover-up"
            href={getLinkUrl(settings.button_group_three_learn_btn_link)}
          >
            {str(settings.button_group_three_learn_btn_title)}
            <ArrowRightIcon />
          </a>
        </div>
      );
    }

    default:
      return null;
  }
}
