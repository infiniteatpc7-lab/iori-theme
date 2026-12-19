"use client";

import React from "react";
import { ElementorNode, getImgUrl, str } from "./utils";
import { CoreWidget } from "./widgets/CoreWidgets";
import { BannerWidget } from "./widgets/BannerWidgets";
import { ContentWidget } from "./widgets/ContentWidgets";
import { CardAndPricingWidget } from "./widgets/CardAndPricingWidgets";
import { SliderAndMediaWidget } from "./widgets/SliderAndMediaWidgets";
import { InteractiveWidget } from "./widgets/InteractiveWidgets";

function toSpacing(val: unknown): string | undefined {
  if (!val || typeof val !== "object") return undefined;
  const v = val as {
    top?: string | number;
    right?: string | number;
    bottom?: string | number;
    left?: string | number;
    unit?: string;
  };
  const unit = v.unit || "px";
  if (v.top === "" && v.right === "" && v.bottom === "" && v.left === "") {
    return undefined;
  }
  const t = v.top !== "" && v.top !== undefined ? `${v.top}${unit}` : "0px";
  const r = v.right !== "" && v.right !== undefined ? `${v.right}${unit}` : "0px";
  const b = v.bottom !== "" && v.bottom !== undefined ? `${v.bottom}${unit}` : "0px";
  const l = v.left !== "" && v.left !== undefined ? `${v.left}${unit}` : "0px";
  return `${t} ${r} ${b} ${l}`;
}

function getBgStyle(settings: Record<string, unknown>): React.CSSProperties {
  const style: React.CSSProperties = {};
  const bgColor = str(settings.background_color);
  const bgImg = getImgUrl(settings.background_image);
  const bgPos = str(settings.background_position);
  const bgRepeat = str(settings.background_repeat);
  const bgSize = str(settings.background_size);
  const borderRadius = toSpacing(settings.border_radius);

  if (bgColor) style.backgroundColor = bgColor;
  if (bgImg) {
    style.backgroundImage = `url(${bgImg})`;
    style.backgroundPosition = bgPos || "top left";
    style.backgroundRepeat = bgRepeat || "no-repeat";
    style.backgroundSize = bgSize && bgSize !== "initial" ? bgSize : "auto";
  }
  if (borderRadius) style.borderRadius = borderRadius;
  return style;
}

function RenderWidget({
  widgetType,
  settings,
}: {
  widgetType: string;
  settings: Record<string, unknown>;
}) {
  return (
    <>
      <CoreWidget widgetType={widgetType} settings={settings} />
      <BannerWidget widgetType={widgetType} settings={settings} />
      <ContentWidget widgetType={widgetType} settings={settings} />
      <CardAndPricingWidget widgetType={widgetType} settings={settings} />
      <SliderAndMediaWidget widgetType={widgetType} settings={settings} />
      <InteractiveWidget widgetType={widgetType} settings={settings} />
    </>
  );
}

function RenderNode({ node }: { node: ElementorNode }) {
  const settings = node.settings || {};

  if (node.elType === "widget" && node.widgetType) {
    const customClass = str(settings._css_classes);
    const margin = toSpacing(settings._margin);
    const padding = toSpacing(settings._padding);
    return (
      <div
        className={`elementor-widget ${customClass}`}
        style={{
          ...(margin ? { margin, width: "auto" } : {}),
          ...(padding ? { padding } : {}),
        }}
      >
        <RenderWidget widgetType={node.widgetType} settings={settings} />
      </div>
    );
  }

  if (node.elType === "column") {
    const colSize = Number(settings._inline_size || settings._column_size || 100);
    const customClass = str(settings.css_classes || settings._css_classes);
    const padding = toSpacing(settings.padding);
    const margin = toSpacing(settings.margin);
    const bgStyle = getBgStyle(settings);

    return (
      <div
        className={`elementor-column ${customClass}`}
        style={{
          width: `${colSize}%`,
          ...bgStyle,
          ...(padding ? { padding } : {}),
          ...(margin ? { margin } : {}),
        }}
      >
        <div className="elementor-widget-wrap">
          {node.elements?.map((child) => (
            <RenderNode key={child.id} node={child} />
          ))}
        </div>
      </div>
    );
  }

  const layout = str(settings.layout, "boxed");
  const isFullWidth = layout === "full_width";
  const gapClass = str(settings.gap) === "no" ? "elementor-gap-no" : "";
  const customClass = str(settings.css_classes);
  const padding = toSpacing(settings.padding);
  const margin = toSpacing(settings.margin);
  const hideDesktop = settings.hide_desktop === "hidden-desktop";
  const bgStyle = getBgStyle(settings);

  return (
    <section
      className={`elementor-section ${
        isFullWidth ? "elementor-section-full_width" : "elementor-section-boxed"
      } ${gapClass} ${hideDesktop ? "elementor-hidden-desktop" : ""} ${customClass}`}
      style={{
        ...bgStyle,
        ...(padding ? { padding } : {}),
        ...(margin ? { margin } : {}),
      }}
    >
      <div className="elementor-container">
        {node.elements?.map((child) => (
          <RenderNode key={child.id} node={child} />
        ))}
      </div>
    </section>
  );
}

export default function ElementorRenderer({ data }: { data: ElementorNode[] }) {
  if (!Array.isArray(data)) return null;
  return (
    <>
      {data.map((node) => (
        <RenderNode key={node.id} node={node} />
      ))}
    </>
  );
}
