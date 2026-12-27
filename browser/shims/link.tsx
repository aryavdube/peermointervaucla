import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { navigate } from "../router";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  scroll?: boolean;
  replace?: boolean;
  prefetch?: boolean;
};

export default function Link({
  href,
  scroll,
  replace,
  prefetch: _prefetch,
  onClick,
  ...rest
}: Props) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    const opensElsewhere =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (event.defaultPrevented || opensElsewhere || rest.target) return;
    event.preventDefault();
    void navigate(href, { scroll, replace });
  }
  return <a href={href} onClick={open} {...rest} />;
}
