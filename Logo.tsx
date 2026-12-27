import horizontalRaw from "../assets/logo-horizontal.svg?raw";
import markRaw from "../assets/logo-mark.svg?raw";

/** Inlined as data URIs so the single-file build stays self-contained. */
const toSrc = (raw: string) => `data:image/svg+xml,${encodeURIComponent(raw)}`;

export const HEADER_LOGO_SRC = toSrc(horizontalRaw);
export const MARK_SRC = toSrc(markRaw);

/** Intrinsic artwork ratio (508 x 102) — used to reserve layout space. */
export const HEADER_LOGO_W = 508;
export const HEADER_LOGO_H = 102;
