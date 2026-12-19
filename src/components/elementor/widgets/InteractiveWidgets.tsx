"use client";

import React, { useState } from "react";
import Link from "next/link";
import postsData from "@/data/posts.json";
import { str, getImgUrl, getLinkUrl, arr, ArrowRightIcon , SafeImg } from "../utils";

export function InteractiveWidget({
  widgetType,
  settings,
}: {
  widgetType: string;
  settings: Record<string, unknown>;
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [openAcc, setOpenAcc] = useState(0);

  switch (widgetType) {
    case "tabs-two": {
      const list = arr(settings.tabs_two_list);
      if (list.length === 0) return null;
      const categories = Array.from(
        new Set(list.map((i) => str(i.tabs_two_item_cat)))
      ).filter(Boolean);
      const currentCat = categories[activeTab] || categories[0];
      const filtered = list.filter((i) => str(i.tabs_two_item_cat) === currentCat);

      return (
        <section className="section bg-faqs">
          <div className="container">
            <div className="row">
              <div className="col-xl-3 col-lg-4">
                <ul className="list-faqs nav nav-tabs mt-lg-4" role="tablist">
                  {categories.map((cat, idx) => (
                    <li key={cat} className="wow animate__animated animate__fadeInUp">
                      <a
                        className={activeTab === idx ? "active" : ""}
                        href={`#tab-${idx}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTab(idx);
                          setOpenAcc(0);
                        }}
                      >
                        <span>{cat}</span>
                        <ArrowRightIcon />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-80 text-start mb-40 wow animate__animated animate__fadeInUp">
                  <a
                    className="btn btn-brand-1 hover-up"
                    href={getLinkUrl(settings.tabs_two_contact_btn_link, "/contact")}
                  >
                    {str(settings.tabs_two_contact_btn, "Contact Us")}
                  </a>
                  <a
                    className="btn btn-default font-sm-bold hover-up"
                    href={getLinkUrl(settings.tabs_two_support_btn_link, "/help-center")}
                  >
                    {str(settings.tabs_two_support_btn, "Support Center")}
                    <ArrowRightIcon />
                  </a>
                </div>
              </div>
              <div className="col-xl-9 col-lg-8">
                <div className="tab-content tab-content-slider">
                  <div className="tab-pane fade active show">
                    <div className="accordion">
                      {filtered.map((item, idx) => {
                        const isOpen = openAcc === idx;
                        return (
                          <div
                            key={idx}
                            className="accordion-item wow animate__animated animate__fadeInUp"
                          >
                            <h5 className="accordion-header">
                              <button
                                className={`accordion-button text-heading-5 ${isOpen ? "" : "collapsed"}`}
                                type="button"
                                onClick={() => setOpenAcc(isOpen ? -1 : idx)}
                              >
                                {str(item.tabs_two_item_btn_text)}
                              </button>
                            </h5>
                            <div className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}>
                              <div
                                className="accordion-body"
                                dangerouslySetInnerHTML={{ __html: str(item.tabs_two_item_desc) }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-tabs": {
      const topTitle = str(settings.tabs_top_title);
      const tabs = arr(settings.iori_tabs);
      const cards = arr(settings.iori_cards);
      const activeTabName = tabs[activeTab] ? str(tabs[activeTab].tab_name) : "";
      const visibleCards =
        activeTabName && cards.some((c) => str(c.card_type) === activeTabName)
          ? cards.filter((c) => str(c.card_type) === activeTabName)
          : cards;

      return (
        <section className="section tabs-section">
          <div className="container">
            {topTitle && (
              <div className="row justify-content-center">
                <div className="col-md-10 col-lg-8 text-center">
                  <h2 className="top_title color-brand-1 mb-20 wow animate__animated animate__fadeInUp">
                    {topTitle}
                  </h2>
                </div>
              </div>
            )}
            {tabs.length > 0 && (
              <div className="text-center mt-25 mb-65 wow animate__animated animate__fadeIn">
                <div className="box-social-media">
                  <ul className="tabs-plan change-media" role="tablist">
                    {tabs.map((tab, idx) => (
                      <li key={idx}>
                        <a
                          className={activeTab === idx ? "active" : ""}
                          href={`#tab-${idx}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveTab(idx);
                          }}
                        >
                          {str(tab.tab_name)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            <div className="row mt-50">
              {visibleCards.map((card, idx) => {
                const imgUrl = getImgUrl(card.card_image);
                return (
                  <div key={idx} className="col-lg-4 col-md-6 social-media">
                    <div className="card-offer-style-2 wow animate__animated animate__fadeInUp">
                      <div className="card-offer hover-up">
                        {imgUrl && (
                          <div className="card-image">
                            <img src={imgUrl} alt={str(card.card_title, "iori")} />
                          </div>
                        )}
                        <div className="card-info">
                          <h4 className="title color-brand-1 mb-15 mt-0">
                            {str(card.card_title)}
                          </h4>
                          <p className="desc mb-15">{str(card.card_description)}</p>
                          <div className="box-button-offer">
                            <a
                              href={getLinkUrl(card.card_button_link)}
                              className="btn btn-default font-sm-bold pl-0 color-brand-1"
                            >
                              {str(card.card_button_text, "Learn more")}
                              <ArrowRightIcon />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      );
    }

    case "tabs-three":
    case "iori-tabs-four": {
      const list = arr(settings.tabs_list || settings.list);
      return (
        <div className="box-tabs">
          <ul className="nav nav-tabs mb-30">
            {list.map((item, idx) => (
              <li key={idx}>
                <a
                  href={`#t-${idx}`}
                  className={activeTab === idx ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab(idx);
                  }}
                >
                  {str(item.tab_title || item.title)}
                </a>
              </li>
            ))}
          </ul>
          {list[activeTab] && (
            <div
              className="tab-content"
              dangerouslySetInnerHTML={{
                __html: str(list[activeTab].tab_desc || list[activeTab].desc),
              }}
            />
          )}
        </div>
      );
    }

    case "accordion":
    case "accordion-two": {
      const list = arr(settings.accordion_list || settings.list);
      return (
        <div className="accordion">
          {list.map((item, idx) => {
            const isOpen = openAcc === idx;
            return (
              <div key={idx} className="accordion-item">
                <h5 className="accordion-header">
                  <button
                    className={`accordion-button text-heading-5 ${isOpen ? "" : "collapsed"}`}
                    type="button"
                    onClick={() => setOpenAcc(isOpen ? -1 : idx)}
                  >
                    {str(item.accordion_title || item.title)}
                  </button>
                </h5>
                <div className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}>
                  <div
                    className="accordion-body"
                    dangerouslySetInnerHTML={{ __html: str(item.accordion_desc || item.desc) }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case "iori-blog-two": {
      const allPosts = postsData as Array<{
        title: string;
        slug: string;
        date: string;
        excerpt: string;
      }>;
      const showCount = Number(settings.show_post || 4);
      const visiblePosts = allPosts.slice(0, showCount > 0 ? showCount : 4);
      const cats = ["Technology", "Marketing", "Media", "SEO"];

      return (
        <section className="section">
          <div className="container">
            <div className="row">
              {visiblePosts.map((post, idx) => {
                const plainExcerpt = (post.excerpt || "").replace(/<[^>]+>/g, "").slice(0, 110);
                return (
                  <div
                    key={post.slug || idx}
                    className="col-xl-3 col-lg-6 col-md-6 mb-30 wow animate__animated animate__fadeIn"
                  >
                    <div className="card-blog-grid card-blog-grid-2 hover-up">
                      <div className="card-image img-reveal">
                        <Link href={`/blog/${post.slug}`}>
                          <img
                            src={`https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/img${(idx % 6) + 1}.png`}
                            alt={post.title || "Iori Blog"}
                          />
                        </Link>
                      </div>
                      <div className="card-info">
                        <Link href={`/blog/${post.slug}`}>
                          <h6 className="blog_two_title color-brand-1">{post.title}</h6>
                        </Link>
                        {plainExcerpt && (
                          <p className="blog_two_desc mt-20">{plainExcerpt}...</p>
                        )}
                        <div className="mt-20 d-flex align-items-center border-top pt-20">
                          <span className="btn btn-border-brand-1 mr-15">
                            {cats[idx % cats.length]}
                          </span>
                          <span className="date-post font-xs color-grey-300 mr-15">
                            {post.date?.slice(0, 10)}
                          </span>
                          <span className="time-read font-xs color-grey-300">3 mins read</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {str(settings.view_more_txt) && (
              <div className="mt-0 mb-30 text-center">
                <a
                  className="btn btn-white-circle font-sm-bold border-brand text-none"
                  href={getLinkUrl(settings.view_more_link, "/blog")}
                >
                  {str(settings.view_more_txt)}
                </a>
              </div>
            )}
          </div>
        </section>
      );
    }

    case "iori-blog":
    case "iori-blog-featured": {
      const allPosts = postsData as Array<{
        title: string;
        slug: string;
        date: string;
        excerpt: string;
      }>;
      const featured = allPosts.slice(0, 2);
      const sidePosts = allPosts.slice(2, 6);
      const btnLabel = str(settings.learn_more_btn, "Learn more");

      return (
        <section className="section">
          <div className="container">
            <div className="row">
              {featured.map((post, idx) => {
                const plainExcerpt = (post.excerpt || "")
                  .replace(/<[^>]+>/g, "")
                  .slice(0, 140);
                return (
                  <div
                    key={post.slug || idx}
                    className="col-lg-4 col-md-6 mb-30 wow animate__animated animate__fadeInUp"
                  >
                    <div className="card-blog-grid card-blog-grid-2 hover-up">
                      <div className="card-image">
                        <Link href={`/blog/${post.slug}`}>
                          <img
                            src={`https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/img${idx + 1}.png`}
                            alt={post.title || "Iori Blog"}
                          />
                        </Link>
                      </div>
                      <div className="card-info">
                        <Link href={`/blog/${post.slug}`}>
                          <h4 className="color-brand-1">{post.title}</h4>
                        </Link>
                        {plainExcerpt && (
                          <p className="font-sm color-grey-500 mt-10 mb-15">
                            {plainExcerpt}...
                          </p>
                        )}
                        <div className="mt-20 d-flex align-items-center justify-content-between">
                          <div className="box-author">
                            <img
                              src="https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/author.png"
                              alt="Iori Team"
                            />
                            <div className="author-info">
                              <span className="font-md-bold color-brand-1 author-name">
                                Iori Team
                              </span>
                              <span className="font-xs color-grey-400 d-block">
                                {post.date?.slice(0, 10)} · 3 mins read
                              </span>
                            </div>
                          </div>
                          <div className="box-button-more text-end">
                            <Link
                              className="btn btn-default font-sm-bold"
                              href={`/blog/${post.slug}`}
                            >
                              {btnLabel}
                              <ArrowRightIcon />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="col-lg-4">
                <ul className="list-blogs">
                  {sidePosts.map((post, idx) => (
                    <li
                      key={post.slug || idx}
                      className="wow animate__animated animate__fadeInUp"
                      data-wow-delay=".2s"
                    >
                      <div className="card-blog-list hover-up">
                        <div className="card-info">
                          <Link href={`/blog/${post.slug}`}>
                            <h5 className="title color-brand-1 mt-0">
                              {post.title}
                            </h5>
                          </Link>
                          <div className="mt-10">
                            <span className="date-post font-xs color-grey-300">
                              <span>{post.date?.slice(0, 10)}</span>
                            </span>
                            <span className="time-read font-xs color-grey-300">
                              <span>3 mins read</span>
                            </span>
                          </div>
                        </div>
                        <div className="card-image">
                          <Link href={`/blog/${post.slug}`}>
                            <img
                              src={`https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/img${(idx % 4) + 3}.png`}
                              alt={post.title || "Iori Blog"}
                            />
                          </Link>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-newsletter-two": {
      const bgImg = getImgUrl(settings.newsletter_two_main_img);
      return (
        <section className="section">
          <div className="container">
            <div
              className="box-newsletter box-newsletter-2 wow animate__animated animate__fadeIn"
              style={bgImg ? { backgroundImage: `url('${bgImg}')` } : undefined}
            >
              <div className="row align-items-center">
                <div className="col-lg-6 col-md-7 m-auto text-center">
                  <span className="subtitle wow animate__animated animate__fadeIn">
                    {str(settings.newsletter_two_subtitle)}
                  </span>
                  <h2 className="title color-brand-1 mb-15 mt-5 wow animate__animated animate__fadeIn">
                    {str(settings.newsletter_two_title)}
                  </h2>
                  <div
                    className="desc wow animate__animated animate__fadeIn"
                    dangerouslySetInnerHTML={{ __html: str(settings.newsletter_two_desc) }}
                  />
                  <div className="form-newsletter mt-30 wow animate__animated animate__fadeIn">
                    <form onSubmit={(e) => e.preventDefault()}>
                      <input type="email" placeholder="Enter your email .." />
                      <button className="btn btn-submit-newsletter" type="submit">
                        <ArrowRightIcon className="w-6 h-6 icon-16" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-newsletter": {
      return (
        <section className="section">
          <div className="container">
            <div className="box-newsletter">
              <div className="row align-items-center">
                <div className="col-lg-5 col-md-12">
                  <div className="box-image-newsletter">
                    {getImgUrl(settings.newsletter_main_img) && (
                      <div className="wow animate__animated animate__zoomIn">
                        <SafeImg className="img-main" src={settings.newsletter_main_img} alt="iori" />
                      </div>
                    )}
                    {getImgUrl(settings.newsletter_left_img) && (
                      <div className="shape-2 image-1">
                        <SafeImg src={settings.newsletter_left_img} alt="iori" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="col-lg-6 col-md-12">
                  <span className="subtitle wow animate__animated animate__fadeIn">
                    {str(settings.newsletter_subtitle)}
                  </span>
                  <h2 className="title color-brand-1 mb-15 mt-5 wow animate__animated animate__fadeIn" data-wow-delay=".1s">
                    {str(settings.newsletter_title)}
                  </h2>
                  <div
                    className="desc wow animate__animated animate__fadeIn"
                    data-wow-delay=".2s"
                    dangerouslySetInnerHTML={{ __html: str(settings.newsletter_desc) }}
                  />
                  <div className="form-newsletter mt-30 wow animate__animated animate__fadeIn" data-wow-delay=".3s">
                    <form onSubmit={(e) => e.preventDefault()}>
                      <input type="email" placeholder="Enter your email .." />
                      <button className="btn btn-submit-newsletter" type="submit">
                        <ArrowRightIcon className="w-6 h-6 icon-16" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-team":
    case "iori-member": {
      return (
        <div className="card-member hover-up wow animate__animated animate__fadeInUp">
          <div className="card-image">
            <SafeImg src={settings.team_img || settings.member_img || settings.image} alt="iori" />
          </div>
          <div className="card-info">
            <h5 className="color-brand-1 mb-5">
              {str(settings.team_name || settings.member_name || settings.title)}
            </h5>
            <p className="font-xs color-grey-500">
              {str(settings.team_designation || settings.member_designation || settings.subtitle)}
            </p>
          </div>
        </div>
      );
    }

    case "iori-contact-info": {
      return (
        <div className="box-contact-info hover-up">
          {getImgUrl(settings.contact_info_img || settings.image) && (
            <div className="mb-15">
              <SafeImg src={settings.contact_info_img || settings.image} alt="iori" />
            </div>
          )}
          <h5 className="color-brand-1 mb-10">{str(settings.contact_info_title || settings.title)}</h5>
          <div
            className="font-md color-grey-500"
            dangerouslySetInnerHTML={{ __html: str(settings.contact_info_desc || settings.desc) }}
          />
        </div>
      );
    }

    case "iori-job-listing": {
      const jobs = [
        { title: "Senior Frontend Engineer (React / Next.js)", location: "Remote", type: "Full Time", salary: "$120k - $150k" },
        { title: "Product Designer (SaaS & Design Systems)", location: "New York, US", type: "Full Time", salary: "$110k - $140k" },
        { title: "Growth Marketing Manager", location: "London, UK", type: "Full Time", salary: "$95k - $125k" },
      ];
      return (
        <div className="row">
          {jobs.map((job, idx) => (
            <div key={idx} className="col-lg-12 mb-20">
              <div className="card-job hover-up d-flex justify-content-between align-items-center p-4 bd-rd8 border">
                <div>
                  <Link href="/job-details">
                    <h4 className="color-brand-1 mb-5">{job.title}</h4>
                  </Link>
                  <span className="font-sm color-grey-500 mr-15">{job.location}</span>
                  <span className="font-sm color-grey-500 mr-15">{job.type}</span>
                  <span className="font-sm-bold color-brand-1">{job.salary}</span>
                </div>
                <Link href="/job-details" className="btn btn-brand-1 hover-up">
                  Apply Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      );
    }

    case "iori-account-box": {
      return (
        <section className="section mt-100">
          <div className="container">
            <div className="box-create-account">
              <div className="row align-items-center">
                <div className="col-lg-6 position-relative mb-30">
                  <div className="box-image-account">
                    <SafeImg className="d-block" src={settings.account_box_main_img} alt="iori" />
                  </div>
                  <div className="cardNumber bg-2">
                    <div className="card-head">
                      <span className="count">{str(settings.account_box_counter_number)}</span>
                      <span className="quantity">{str(settings.account_box_counter_quantity)}</span>
                    </div>
                    <div className="card-description subject">
                      {str(settings.account_box_counter_subject)}
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <span className="title-line line-48 wow animate__animated animate__fadeIn">
                    {str(settings.account_box_subtitle)}
                  </span>
                  <h2 className="title color-brand-1 mb-20 mt-10 wow animate__animated animate__fadeIn">
                    {str(settings.account_box_title)}
                  </h2>
                  <div
                    className="desc mb-50 wow animate__animated animate__fadeIn"
                    dangerouslySetInnerHTML={{ __html: str(settings.account_box_desc) }}
                  />
                  <div className="row">
                    <div className="col-lg-6 col-sm-6 mb-30 wow animate__animated animate__fadeIn">
                      <div className="box-image-bg-60">
                        <SafeImg className="d-block" src={settings.account_box_self_img} alt="iori" />
                      </div>
                      <h6 className="color-brand-1 mt-10 mb-15">{str(settings.account_box_self_title)}</h6>
                      <div
                        className="font-xs color-grey-500"
                        dangerouslySetInnerHTML={{ __html: str(settings.account_box_self_desc) }}
                      />
                    </div>
                    <div className="col-lg-6 col-sm-6 wow animate__animated animate__fadeIn">
                      <div className="box-image-bg-60">
                        <SafeImg className="d-block" src={settings.account_box_self_img2} alt="iori" />
                      </div>
                      <h6 className="color-brand-1 mt-10 mb-15">{str(settings.account_box_self_title2)}</h6>
                      <div
                        className="font-xs color-grey-500"
                        dangerouslySetInnerHTML={{ __html: str(settings.account_box_self_desc2) }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "iori-register":
    case "iori-account-box-two": {
      return (
        <div className="box-register p-4 bd-rd8 border">
          <h3 className="color-brand-1 mb-20">{str(settings.title, "Create an Account")}</h3>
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
            <button className="btn btn-brand-1-full" type="submit">
              Submit
            </button>
          </form>
        </div>
      );
    }

    case "iori-search-box": {
      return (
        <div className="box-search-help mb-30">
          <form onSubmit={(e) => e.preventDefault()} className="d-flex">
            <input className="form-control mr-10" type="text" placeholder="Search for answers..." />
            <button className="btn btn-brand-1" type="submit">
              Search
            </button>
          </form>
        </div>
      );
    }

    case "iori-button-filter":
    case "iori-button-portfolio": {
      return null;
    }

    default:
      return null;
  }
}
