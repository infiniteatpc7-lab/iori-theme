"use client";

import React, { useState } from "react";
import { str, getImgUrl, getLinkUrl, arr, ArrowRightIcon, CheckIcon , SafeImg } from "../utils";

export function CardAndPricingWidget({
  widgetType,
  settings,
}: {
  widgetType: string;
  settings: Record<string, unknown>;
}) {
  const [priceTab, setPriceTab] = useState<"monthly" | "yearly">("monthly");
  switch (widgetType) {
    case "iori-card": {
      const cardImg = getImgUrl(settings.card_img);
      return (
        <div className="wow animate__animated animate__fadeInUp">
          <div className="card-offer hover-up">
            {cardImg && (
              <div className="card-image">
                <img src={cardImg} alt="iori" />
              </div>
            )}
            <div className="card-info">
              <h4 className="card_title color-brand-1 mb-15">{str(settings.card_title)}</h4>
              <div
                className="card_desc mb-15"
                dangerouslySetInnerHTML={{ __html: str(settings.card_desc) }}
              />
              <div className="box-button-offer">
                <a
                  href={getLinkUrl(settings.card_btn_link)}
                  className="btn btn-default font-sm-bold pl-0 color-brand-1"
                >
                  {str(settings.card_btn)}
                  <ArrowRightIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case "iori-card-two": {
      return (
        <div className="wow animate__animated animate__fadeIn">
          <div className="card-offer card-we-do hover-up">
            <div className="card-image">
              <SafeImg src={settings.card_two_img} alt="iori" />
            </div>
            <div className="card-info">
              <h4 className="color-brand-1 mb-10 mt-0">
                <a
                  href={getLinkUrl(settings.card_two_title_link)}
                  className="card_two_title color-brand-1"
                  style={{ color: "#024430" }}
                >
                  {str(settings.card_two_title)}
                </a>
              </h4>
              <div
                className="card_two_desc mb-5"
                dangerouslySetInnerHTML={{ __html: str(settings.card_two_desc) }}
              />
              <div className="box-button-offer">
                <a
                  href={getLinkUrl(settings.card_two_btn_link)}
                  className="btn btn-default font-sm-bold pl-0 color-brand-1"
                >
                  {str(settings.card_two_btn)}
                  <ArrowRightIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case "iori-card-three": {
      const bg = str(settings.card_three_option_bg);
      return (
        <div
          className="card-offer-style-2 card-left hover-up"
          style={bg ? { backgroundColor: bg } : undefined}
        >
          <div className="card-offer" style={{ border: "0px" }}>
            <div className="card-image">
              <SafeImg src={settings.card_three_img || settings.card_img} alt="iori" />
            </div>
            <div className="card-info">
              <h4 className="color-brand-1 mb-10">{str(settings.card_three_title || settings.card_title)}</h4>
              <div
                className="font-md color-grey-500 mb-15"
                dangerouslySetInnerHTML={{ __html: str(settings.card_three_desc || settings.card_desc) }}
              />
              <div className="box-button-offer">
                <a
                  href={getLinkUrl(settings.card_three_btn_link || settings.card_btn_link)}
                  className="btn btn-default font-sm-bold pl-0 color-brand-1"
                >
                  {str(settings.card_three_btn || settings.card_btn || "Learn More")}
                  <ArrowRightIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case "iori-card-four":
    case "iori-card-six":
    case "iori-card-seven": {
      const title = str(
        settings.card_four_title ||
          settings.card_six_title ||
          settings.card_seven_title ||
          settings.card_title
      );
      const desc = str(
        settings.card_four_desc ||
          settings.card_six_desc ||
          settings.card_seven_desc ||
          settings.card_desc
      );
      const img = getImgUrl(
        settings.card_four_img ||
          settings.card_six_img ||
          settings.card_seven_img ||
          settings.card_img
      );
      return (
        <div className="card-offer hover-up wow animate__animated animate__fadeInUp">
          {img && (
            <div className="card-image">
              <img src={img} alt="iori" />
            </div>
          )}
          <div className="card-info">
            <h4 className="color-brand-1 mb-10">{title}</h4>
            <div className="font-md color-grey-500" dangerouslySetInnerHTML={{ __html: desc }} />
          </div>
        </div>
      );
    }

    case "iori-card-small": {
      const link = getLinkUrl(settings.card_small_title_link || settings.card_small_img_link || "#");
      const title = str(settings.card_small_title || settings.title);
      const desc = str(settings.card_small_desc || settings.desc);
      return (
        <div className="card-small hover-up">
          <div className="card-image">
            <a href={link}>
              <div className="box-image">
                <SafeImg src={settings.card_small_img || settings.image} alt={title || "iori"} />
              </div>
            </a>
          </div>
          <div className="card-info">
            <a href={link}>
              <h6 className="color-brand-1 mb-10 icon-up">{title}</h6>
            </a>
            {desc && (
              <div
                className="font-sm color-grey-500"
                dangerouslySetInnerHTML={{ __html: desc }}
              />
            )}
          </div>
        </div>
      );
    }

    case "iori-price": {
      const list = arr(settings.price_plan_lists);
      const thumb = getImgUrl(settings.price_plan_thumb);
      return (
        <section className="section bg-plan">
          <div className="card-plan hover-up">
            <div className="card-image-plan">
              {thumb && (
                <div className="icon-plan">
                  <img src={thumb} alt="iori" />
                </div>
              )}
              <div className="info-plan">
                <h4 className="color-brand-1 my-0">{str(settings.price_plan_title)}</h4>
                <p className="subtitle color-grey-400 mb-0">{str(settings.price_plan_subtitle)}</p>
              </div>
            </div>
            <div className="box-day-trial">
              <span className="price color-brand-1">{str(settings.price_plan_number)}</span>
              <span className="duration">{str(settings.price_plan_duration)}</span>
              <br />
              <span className="bill">{str(settings.price_plan_bill)}</span>
            </div>
            <div className="mt-30 mb-30">
              <ul className="list-ticks list-ticks-2">
                {list.map((item, idx) => (
                  <li key={idx} className="d-flex">
                    <CheckIcon className={`w-6 h-6 icon-16 ${str(item.price_plan_item_icon)}`} />
                    <span dangerouslySetInnerHTML={{ __html: str(item.price_plan_item_list) }} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-20">
              <a
                className="btn btn-brand-1-full hover-up"
                href={getLinkUrl(settings.price_plan_btn_link)}
              >
                {str(settings.price_plan_btn)}
                <ArrowRightIcon className="w-6 h-6 icon-16 ml-10" />
              </a>
            </div>
          </div>
        </section>
      );
    }

    case "iori-price-two": {
      const cards = arr(settings.price_two_card_list);
      const monthlyLabel = str(settings.price_two_monthly_tab, "Monthly");
      const yearlyLabel = str(settings.price_two_yearly_tab, "Yearly");
      const tableStyle = str(settings.price_table_style, "style1");
      const activeType =
        priceTab === "monthly" ? monthlyLabel.toLowerCase() : yearlyLabel.toLowerCase();
      const filteredCards = cards.some(
        (c) => str(c.price_two_card_type).toLowerCase() === activeType
      )
        ? cards.filter((c) => str(c.price_two_card_type).toLowerCase() === activeType)
        : cards;
      const colClass = str(
        settings.price_table_col,
        filteredCards.length === 4 ? "col-xl-3" : "col-xl-4"
      );

      return (
        <section className="section">
          <div className="row align-items-center">
            <div className="col-lg-12 text-center">
              <ul className="tabs-plan change-price-plan" role="tablist">
                <li className="wow animate__animated animate__fadeIn">
                  <a
                    className={priceTab === "monthly" ? "active" : ""}
                    href="#monthly"
                    onClick={(e) => {
                      e.preventDefault();
                      setPriceTab("monthly");
                    }}
                  >
                    {monthlyLabel}
                  </a>
                </li>
                <li className="wow animate__animated animate__fadeIn" data-wow-delay=".1s">
                  <a
                    className={priceTab === "yearly" ? "active" : ""}
                    href="#yearly"
                    onClick={(e) => {
                      e.preventDefault();
                      setPriceTab("yearly");
                    }}
                  >
                    {yearlyLabel}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="row mt-50">
            {filteredCards.map((card, idx) => {
              const imgUrl = getImgUrl(card.price_two_image);
              const featureItems = str(card.price_two_lists)
                .split(/<br\s*\/?>|\n/i)
                .map((s) => s.trim())
                .filter(Boolean);
              return (
                <div
                  key={idx}
                  className={`${colClass} col-lg-6 col-md-6 wow animate__animated animate__fadeIn`}
                >
                  <div
                    className={`${
                      tableStyle === "style2" ? "card-plan" : "card-plan-default"
                    } card-plan-style-2 hover-up`}
                  >
                    <div className={`card-plan ${tableStyle === "style2" ? "style-plan2" : ""}`}>
                      {Boolean(card.price_two_popular) && str(card.price_two_populartext) && (
                        <label className="popular">{str(card.price_two_populartext)}</label>
                      )}
                      <div className="card-image-plan">
                        {imgUrl && (
                          <div className="icon-plan">
                            <img src={imgUrl} alt={str(card.price_two_title, "iori")} />
                          </div>
                        )}
                        <div className="info-plan">
                          <h4 className="title color-brand-1 my-0">{str(card.price_two_title)}</h4>
                          <div className="subtitle">{str(card.price_two_subtitle)}</div>
                        </div>
                      </div>
                      <div className="box-day-trial">
                        <span className="font-lg-bold color-brand-1">
                          {str(card.price_two_price)}
                        </span>
                        <span className="duration">{str(card.price_two_duration)}</span>
                        <br />
                        <span className="bill">{str(card.price_two_bill)}</span>
                      </div>
                      <div className="mt-20">
                        <a
                          className="btn btn-brand-1-full hover-up"
                          href={getLinkUrl(card.price_two_btn_link)}
                        >
                          {str(card.price_two_btn, "Get Started")}
                          <ArrowRightIcon className="w-6 h-6 icon-16 ml-10" />
                        </a>
                      </div>
                    </div>
                    {featureItems.length > 0 && (
                      <div className="mt-30 mb-30 wow animate__animated animate__fadeIn">
                        <ul className="list-ticks list-ticks-2">
                          {featureItems.map((feat, fIdx) => (
                            <li key={fIdx}>
                              <CheckIcon />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    case "iori-price-table": {
      const list = arr(settings.price_plan_lists || settings.list);
      return (
        <div className="card-plan card-plan-2 hover-up">
          <div className="card-image-plan">
            {getImgUrl(settings.price_plan_thumb) && (
              <div className="icon-plan">
                <SafeImg src={settings.price_plan_thumb} alt="iori" />
              </div>
            )}
            <div className="info-plan">
              <h4 className="color-brand-1 my-0">{str(settings.price_plan_title || settings.title)}</h4>
              <p className="subtitle color-grey-400 mb-0">{str(settings.price_plan_subtitle || settings.subtitle)}</p>
            </div>
          </div>
          <div className="box-day-trial">
            <span className="price color-brand-1">{str(settings.price_plan_number || settings.price)}</span>
            <span className="duration">{str(settings.price_plan_duration || settings.duration)}</span>
          </div>
          <div className="mt-30 mb-30">
            <ul className="list-ticks list-ticks-2">
              {list.map((item, idx) => (
                <li key={idx} className="d-flex">
                  <CheckIcon />
                  <span>{str(item.price_plan_item_list || item.title)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-20">
            <a
              className="btn btn-brand-1-full hover-up"
              href={getLinkUrl(settings.price_plan_btn_link || settings.btn_link)}
            >
              {str(settings.price_plan_btn || settings.btn_text || "Get Started")}
              <ArrowRightIcon className="w-6 h-6 icon-16 ml-10" />
            </a>
          </div>
        </div>
      );
    }

    case "iori-counter-two": {
      const list = arr(settings.counter_two_list);
      return (
        <section className="section">
          <div className="container">
            <div className="row">
              <div className="col-xl-4 col-lg-3">
                <h3 className="counter_title color-brand-1 mb-20 wow animate__animated animate__fadeIn">
                  {str(settings.counter_two_title)}
                </h3>
              </div>
              <div className="col-xl-8 col-lg-9">
                <div className="row">
                  {list.map((item, idx) => (
                    <div
                      key={idx}
                      className="col-lg-3 col-md-3 col-sm-6 col-6 text-lg-end text-center mb-20"
                    >
                      <h2 className="counter_number_content color-brand-1">
                        <span className="counter">{str(item.counter_two_number)}</span>
                        <span className="quantity">{str(item.counter_two_quantity)}</span>
                      </h2>
                      <p className="subject">{str(item.counter_two_subject)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="border-bottom mt-70"></div>
        </section>
      );
    }

    case "iori-counter":
    case "iori-counter-three":
    case "iori-counter-four": {
      return (
        <div className="counter_content">
          <h2 className="mb-0">
            <span className="count number">{str(settings.counter_number || settings.number || "100")}</span>
            <span className="quantity">{str(settings.counter_quantity || settings.quantity || "+")}</span>
          </h2>
          <p className="subject">{str(settings.counter_subject || settings.subject || settings.title)}</p>
        </div>
      );
    }

    default:
      return null;
  }
}
