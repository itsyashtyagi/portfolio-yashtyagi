import { AppleIcon, PlayStoreIcon } from "@/components/common/Icons";

export function StoreButton({ platform, href, label }) {
  if (!href || href === "#") return null;

  const isPlay = platform === "play";
  const defaultLabel = isPlay ? "Google Play" : "App Store";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="store-btn"
    >
      {isPlay ? <PlayStoreIcon size={16} /> : <AppleIcon size={16} />}
      <span>{label || defaultLabel}</span>
    </a>
  );
}
