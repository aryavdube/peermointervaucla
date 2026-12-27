import { createElement, useEffect, useState } from "react";
import { Fragment, jsx as jsxOf, jsxs as jsxsOf } from "react/jsx-runtime";
import { withBase } from "../router";

/** Gives plain links and files in the app the address they have on this site. */
type Attributes = Record<string, unknown> & { src?: string; href?: string };

function StoredImage({ src, ...rest }: Attributes) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    let created = "";
    let isCurrent = true;
    void fetch(src!)
      .then((response) => response.blob())
      .then((blob) => {
        if (!isCurrent) return;
        created = URL.createObjectURL(blob);
        setUrl(created);
      });
    return () => {
      isCurrent = false;
      if (created) URL.revokeObjectURL(created);
    };
  }, [src]);
  return createElement("img", { ...rest, src: url });
}

function adapt(type: unknown, props: Attributes): [unknown, Attributes] {
  if (type === "img" && props.src?.startsWith("/projects/")) {
    return [StoredImage, props];
  }
  if ((type === "img" || type === "video") && props.src) {
    return [type, { ...props, src: withBase(props.src) }];
  }
  if (type === "a" && props.href) {
    return [type, { ...props, href: withBase(props.href) }];
  }
  return [type, props];
}

type Make = (
  type: never,
  props: Attributes,
  key?: string,
) => React.ReactElement;
const wrap =
  (make: Make): Make =>
  (type, props, key) => {
    const [nextType, nextProps] = adapt(type, props);
    return make(nextType as never, nextProps, key);
  };

export const jsx = wrap(jsxOf as Make);
export const jsxs = wrap(jsxsOf as Make);
export { Fragment };
