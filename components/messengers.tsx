import type { ReactNode } from "react";
import { MaxIcon, PhoneIcon, TelegramIcon, WhatsappIcon } from "@/components/icons";
import { TrackLink } from "@/components/track-link";
import { site } from "@/lib/content";

const iconClass =
  "grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-ink bg-white text-ink shadow-icon";

export function MessengerLinks({
  channel = false,
  className = "",
  compact = false,
  large = false,
}: {
  channel?: boolean;
  className?: string;
  compact?: boolean;
  large?: boolean;
}) {
  const buttonClass = large
    ? "grid h-16 w-16 place-items-center rounded-full border-[3px] border-ink bg-white text-ink shadow-icon"
    : compact
      ? "grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-ink bg-white text-ink shadow-icon"
      : iconClass;
  const glyph = large ? "h-8 w-8" : "h-5 w-5";
  const items = channel
    ? [
        site.channels.max ? { href: site.channels.max, label: "Канал в MAX", goal: "max_channel_click", mark: "MAX" } : null,
        { href: site.channels.telegram || site.telegram, label: "Канал в Telegram", goal: "telegram_channel_click", mark: "TG" },
        site.channels.vk ? { href: site.channels.vk, label: "ВКонтакте", goal: "vk_click", mark: "VK" } : null,
      ]
    : [
        { href: site.whatsapp, label: "WhatsApp", goal: "whatsapp_click", mark: "WA" },
        { href: site.telegram, label: "Telegram", goal: "telegram_click", mark: "TG" },
        { href: site.max, label: "MAX", goal: "max_click", mark: "MAX" },
      ];

  return (
    <div className={`flex items-center ${large ? "gap-4" : "gap-2"} ${className}`}>
      {items.filter(Boolean).map((item) => {
        if (!item) return null;
        const icon = (
          <>
            {item.mark === "WA" ? <WhatsappIcon className={`${glyph} text-[#25D366]`} /> : null}
            {item.mark === "TG" ? <TelegramIcon className={`${glyph} text-[#2AABEE]`} /> : null}
            {item.mark === "MAX" ? <MaxIcon className={glyph} /> : null}
            {item.mark === "VK" ? <span className={large ? "text-lg font-black" : "text-[11px] font-black"}>VK</span> : null}
          </>
        );
        if (!item.href) {
          return (
            <span key={item.goal} className={buttonClass} aria-label={item.label} title={item.label}>
              {icon}
            </span>
          );
        }
        return (
          <TrackLink key={item.goal + item.href} href={item.href} goal={item.goal} target="_blank" rel="noopener noreferrer" className={buttonClass} aria-label={item.label} title={item.label}>
            {icon}
          </TrackLink>
        );
      })}
    </div>
  );
}

const headerIconClass =
  "grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-ink bg-white text-ink shadow-icon max-[639px]:h-9 max-[639px]:w-9";

function SocialGroup({ lines, children, labelClass = "text-[11px] leading-[1.05]" }: { lines: [string, string]; children: ReactNode; labelClass?: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`text-right font-extrabold ${labelClass}`}>
        {lines[0]}
        <br />
        {lines[1]}
      </span>
      {children}
    </div>
  );
}

function HeaderRule() {
  return <span className="mx-0.5 h-10 w-px shrink-0 bg-ink" aria-hidden="true" />;
}

const channelLinks = [
  { href: site.channels.max, label: "Канал в MAX", goal: "max_channel_click", mark: "MAX" },
  { href: site.channels.telegram, label: "Канал в Telegram", goal: "telegram_channel_click", mark: "TG" },
  { href: site.channels.vk, label: "ВКонтакте", goal: "vk_click", mark: "VK" },
] as const;

function ChannelIcon({ mark }: { mark: "MAX" | "TG" | "VK" }) {
  if (mark === "MAX") return <MaxIcon className="h-5 w-5" />;
  if (mark === "VK") return <span className="text-[11px] font-black leading-none">VK</span>;
  return <TelegramIcon className="h-5 w-5 text-[#2AABEE]" />;
}

export function ContactSocial({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-3 ${className}`}>
      <SocialGroup lines={["Наши", "каналы"]} labelClass="text-sm leading-tight">
        <div className="flex items-center gap-2">
          {channelLinks.map((item) => (
            <TrackLink
              key={item.label}
              href={item.href || "/#channels"}
              goal={item.href ? item.goal : undefined}
              target={item.href ? "_blank" : undefined}
              rel={item.href ? "noopener noreferrer" : undefined}
              className={iconClass}
              aria-label={item.label}
              title={item.label}
            >
              <ChannelIcon mark={item.mark} />
            </TrackLink>
          ))}
        </div>
      </SocialGroup>
      <div className="flex items-center gap-3">
        <span className="h-11 w-px shrink-0 bg-ink" aria-hidden="true" />
        <SocialGroup lines={["Написать", "нам"]} labelClass="text-sm leading-tight">
          <MessengerLinks />
        </SocialGroup>
      </div>
    </div>
  );
}

export function HeaderSocial() {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
      <SocialGroup lines={["Наши", "каналы"]}>
        <div className="flex items-center gap-1.5">
          {channelLinks.map((item) => (
            <TrackLink
              key={item.label}
              href={item.href || "/#channels"}
              goal={item.href ? item.goal : undefined}
              target={item.href ? "_blank" : undefined}
              rel={item.href ? "noopener noreferrer" : undefined}
              className={headerIconClass}
              aria-label={item.label}
              title={item.label}
            >
              <ChannelIcon mark={item.mark} />
            </TrackLink>
          ))}
        </div>
      </SocialGroup>
      <div className="flex items-center gap-2">
        <HeaderRule />
        <SocialGroup lines={["Написать", "нам"]}>
          <MessengerLinks compact className="gap-1.5 [&_a]:h-10 [&_a]:w-10 [&_span]:h-10 [&_span]:w-10" />
        </SocialGroup>
      </div>
      <div className="flex items-center gap-2">
        <HeaderRule />
        <TrackLink href={`tel:${site.phoneTel}`} goal="phone_click" className="inline-flex items-center gap-1.5 whitespace-nowrap font-display text-[15px] font-black text-ink" aria-label={`Позвонить ${site.phoneDisplay}`}>
          <span className={headerIconClass}>
            <PhoneIcon className="h-5 w-5" />
          </span>
          {site.phoneDisplay}
        </TrackLink>
      </div>
    </div>
  );
}
