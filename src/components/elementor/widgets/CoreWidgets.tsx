"use client";

import React from "react";
import { str, getImgUrl, getLinkUrl, arr } from "../utils";

export function CoreWidget({
  widgetType,
  settings,
}: {
  widgetType: string;
  settings: Record<string, unknown>;
}) {
  switch (widgetType) {
    case "heading": {
      const title = str(settings.title);
      const tag = str(settings.header_size, "h2") as keyof React.JSX.IntrinsicElements;
      const align = str(settings.align);
      const color = str(settings.title_color);
      const Tag = ["h1", "h2", "h3", "h4", "h5", "h6", "div", "span", "p"].includes(tag)
        ? tag
        : "h2";
      const cls = `elementor-heading-title ${!color ? "color-brand-1" : ""} ${align ? `elementor-align-${align}` : ""}`;
      return (
        <Tag
          className={cls}
          style={color ? { color } : undefined}
          dangerouslySetInnerHTML={{ __html: title }}
        />
      );
    }

    case "text-editor": {
      const editor = str(settings.editor);
      const align = str(settings.align);
      const color = str(settings.text_color);
      return (
        <div
          className={`elementor-text-editor ${align ? `elementor-align-${align}` : ""}`}
          style={color ? { color } : undefined}
          dangerouslySetInnerHTML={{ __html: editor }}
        />
      );
    }

    case "image": {
      const imgUrl = getImgUrl(settings.image);
      if (!imgUrl) return null;
      const align = str(settings.align);
      const link = getLinkUrl(settings.link, "");
      const imgEl = <img src={imgUrl} alt={str(settings.caption, "iori")} />;
      return (
        <div className={`elementor-image ${align ? `elementor-align-${align}` : ""}`}>
          {link ? <a href={link}>{imgEl}</a> : imgEl}
        </div>
      );
    }

    case "button": {
      const text = str(settings.text, "Click here");
      const link = getLinkUrl(settings.link);
      const align = str(settings.align);
      return (
        <div className={`elementor-button-wrapper ${align ? `elementor-align-${align}` : ""}`}>
          <a className="btn btn-brand-1 hover-up" href={link}>
            <span>{text}</span>
          </a>
        </div>
      );
    }

    case "icon": {
      const align = str(settings.align);
      return (
        <div className={`elementor-icon-wrapper ${align ? `elementor-align-${align}` : ""}`}>
          <div className="elementor-icon">
            <i className="fi-rr-check" aria-hidden="true" />
          </div>
        </div>
      );
    }

    case "icon-list": {
      const list = arr(settings.icon_list);
      return (
        <ul className="elementor-icon-list-items list-unstyled">
          {list.map((item, idx) => (
            <li key={idx} className="elementor-icon-list-item mb-10">
              <span className="elementor-icon-list-text">{str(item.text)}</span>
            </li>
          ))}
        </ul>
      );
    }

    case "html": {
      return (
        <div
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: str(settings.html) }}
        />
      );
    }

    case "shortcode": {
      const sc = str(settings.shortcode);
      if (sc.includes("contact-form-7") || sc.includes("mc4wp")) {
        return (
          <form className="box-form-contact" onSubmit={(e) => e.preventDefault()}>
            <div className="row">
              <div className="col-lg-6 col-sm-6">
                <div className="form-group mb-25">
                  <input className="form-control icon-user" type="text" placeholder="Your name" />
                </div>
              </div>
              <div className="col-lg-6 col-sm-6">
                <div className="form-group mb-25">
                  <input className="form-control icon-email" type="email" placeholder="Email" />
                </div>
              </div>
              <div className="col-lg-6 col-sm-6">
                <div className="form-group mb-25">
                  <input className="form-control icon-phone" type="text" placeholder="Phone" />
                </div>
              </div>
              <div className="col-lg-6 col-sm-6">
                <div className="form-group mb-25">
                  <input className="form-control icon-company" type="text" placeholder="Company" />
                </div>
              </div>
              <div className="col-lg-12">
                <div className="form-group mb-25">
                  <textarea className="form-control textarea-control" placeholder="Write something" />
                </div>
              </div>
              <div className="col-xl-4 col-lg-5 col-md-5 col-sm-6 col-9">
                <div className="form-group">
                  <button className="btn btn-brand-1-full font-sm" type="submit">
                    Send message
                  </button>
                </div>
              </div>
            </div>
          </form>
        );
      }
      return <div dangerouslySetInnerHTML={{ __html: sc }} />;
    }

    default:
      return null;
  }
}
