import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChampionCards } from "@/components/champion-cards";
import { CoachPlaque } from "@/components/coach-plaque";
import { FaqList } from "@/components/faq-list";
import { MapEmbed } from "@/components/map-embed";
import { BreakdancePrices } from "@/components/price-cards";
import { ContactSocial, MessengerLinks } from "@/components/messengers";
import { Quiz } from "@/components/quiz";
import { ReviewsRail } from "@/components/reviews-rail";
import { SignupButton } from "@/components/signup-button";
import { TrackLink } from "@/components/track-link";
import { VideoGrid } from "@/components/video-grid";
import {
  ageGroups,
  belts,
  championsDoc,
  faq,
  coaches,
  directionLabel,
  directions,
  groupById,
  lessonPlan,
  motivation,
  offer,
  prices,
  reviewsDoc,
  sectionLabel,
  site,
  stats,
  eventHub,
  history,
  scheduleDoc,
  videos,
} from "@/lib/content";
import { formatRub, largeFamilyPrice } from "@/lib/money";
const tint: Record<string, string> = {
  sun: "bg-tint-sun",
  mint: "bg-tint-mint",
  pink: "bg-tint-pink",
  blue: "bg-tint-blue",
  orange: "bg-orange",
  pale: "bg-blue-pale",
};

const directionCards = [directions.wushu, directions.acrobatics, directions.breakdance, directions.group3];

export function HomeView() {
  const family = largeFamilyPrice(prices.subscription, prices.largeFamilyDiscountPercent);
  const secondChild = largeFamilyPrice(prices.subscription, prices.secondChildDiscountPercent);
  const featured = championsDoc.items.filter((item) => item.featured && item.consent);
  const historyShots = ["/history/sword.jpg", "/history/master.jpg", "/history/china-team.jpg"].flatMap((src) => {
    const photo = history.photos.find((item) => item.src === src);
    return photo ? [photo] : [];
  });
  const motivationOn = motivation.effortPatches || motivation.yearEndUniform;
  const yandexItems = reviewsDoc.yandex.items.filter((item) => item.visible);

  return (
    <div className="pb-24 md:pb-0">
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute -left-20 bottom-0 h-[420px] w-[420px] rounded-full bg-[#FFE17A] max-md:hidden" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-16 -top-10 h-[360px] w-[360px] rounded-full bg-blue-pale max-md:hidden" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-wrap items-center gap-8 px-6 py-16 max-md:px-[18px] max-md:py-10 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:items-start xl:px-10">
          <div className="min-w-0">
            <p className="inline-flex rounded-pill bg-pink px-3.5 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-white">{site.hero.kicker}</p>
            <h1 className="mt-4 max-w-[12em] font-display text-[clamp(2rem,1.15rem+2vw,2.85rem)] font-black leading-[1.05] tracking-[-0.015em] text-ink">
              {site.hero.h1.endsWith(site.hero.h1Accent) ? (
                <>
                  {site.hero.h1.slice(0, -site.hero.h1Accent.length).trim()}{" "}
                  <span className="marker whitespace-nowrap text-pink">{site.hero.h1Accent}</span>
                </>
              ) : (
                site.hero.h1
              )}
            </h1>
            <p className="mt-4 max-w-xl text-[19px] font-bold max-md:text-base">{site.hero.subtitle}</p>
            <OpeningsList className="mt-4 max-w-xl" />
            <div className="mt-5 flex items-start gap-12 xl:gap-14">
              <div className="flex w-fit max-w-xl flex-wrap items-center gap-3 rounded-rate border-[3px] border-ink bg-white p-3 shadow-rate">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#FC3F1D] font-black text-white">Я</span>
                <span>
                  <b>
                    <span className="text-[#FFB400]" aria-hidden="true">★ </span>
                    {reviewsDoc.yandex.scoreLabel} · {reviewsDoc.yandex.countLabel} оценок
                  </b>
                </span>
              </div>
              {site.hero.cornerPhoto ? (
                <Link href="/wushu" className="relative z-0 mt-5 hidden w-[210px] shrink-0 translate-x-6 rotate-2 xl:block">
                  <span className="relative block aspect-[2/3] overflow-hidden rounded-[28px] border-4 border-ink shadow-card">
                    <Image
                      src={site.hero.cornerPhoto}
                      alt={site.hero.cornerAlt}
                      fill
                      sizes="210px"
                      className="object-cover"
                    />
                  </span>
                </Link>
              ) : null}
            </div>
          </div>
          <div className="relative">
            {site.hero.photo ? (
              <div className="relative aspect-[3/2] rotate-3 overflow-hidden rounded-photo border-4 border-ink shadow-photo max-md:rotate-0 max-md:rounded-[26px] max-md:shadow-card">
                <Image
                  src={site.hero.photo}
                  alt={site.hero.mediaAlt}
                  width={1600}
                  height={1066}
                  priority
                  sizes="(min-width: 1280px) 640px, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="stripes grid min-h-64 rotate-3 place-items-center rounded-photo border-4 border-ink p-6 text-center font-black text-white shadow-photo max-md:min-h-[170px] max-md:rotate-0 max-md:rounded-[26px] max-md:shadow-card">
                {site.hero.mediaAlt}
              </div>
            )}
            <article className="relative z-10 -mt-10 rounded-offer border-[3px] border-ink bg-white p-6 shadow-offer max-md:mt-4 xl:-ml-8 xl:max-w-[430px]">
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-pink">{offer.eyebrow}</p>
              <h2 className="mt-2 font-display text-[38px] font-black leading-none max-md:text-[30px]">{offer.title}</h2>
              <p className="mt-3 text-base text-ink-2">{offer.text}</p>
              <p className="mt-2 text-[15px] font-extrabold">{offer.mainCondition}</p>
              <ul className="mt-4 grid gap-2 text-[15px] font-bold">
                {offer.bullets.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-mint text-xs font-black text-ink">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <SignupButton placement="hero" className="mt-4 flex h-14 w-full items-center justify-center rounded-btn border-[2.5px] border-ink bg-orange font-black text-ink shadow-btn-main">
                {offer.cta}
              </SignupButton>
              <Link href={offer.guaranteeHref} className="mt-3 inline-flex min-h-11 items-center font-extrabold text-blue underline">
                {offer.guaranteeLabel}
              </Link>
              <p className="mt-1 text-sm leading-snug text-ink-2">{offer.conditionsNote}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="history" className="scroll-mt-28 border-y-[3px] border-ink bg-white py-16 max-md:py-12">
        <div className="mx-auto grid max-w-wrap items-center gap-8 px-10 max-md:px-[18px] lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">История</p>
            <h2 className="mt-4 font-display text-h2 font-black">{history.title}</h2>
            <p className="mt-4 max-w-xl">{history.lead}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {history.chapters.map((chapter) => (
                <li key={chapter.title} className="rounded-pill border-2 border-ink bg-white px-3 py-1.5 text-sm font-extrabold">
                  {chapter.title}
                </li>
              ))}
            </ul>
            <Link href="/club-history" className="mt-5 inline-flex min-h-11 items-center font-black text-blue underline">
              Вся история
            </Link>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            {historyShots.map((photo) => (
              <li key={photo.src} className="overflow-hidden rounded-card border-[3px] border-ink bg-white shadow-card-sm">
                <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="aspect-[3/4] w-full object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="why" className="mx-auto max-w-wrap px-10 py-24 max-md:px-[18px] max-md:py-14">
        <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("tasks")}</p>
        <h2 className="mt-4 max-w-3xl font-display text-h2 font-black">{site.why.title}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {site.why.cards.map((card) => (
            <article key={card.problem} className="rounded-card border-[3px] border-ink bg-white p-6 shadow-card">
              <h3 className="font-display text-2xl font-black">{card.problem}</h3>
              <p className="mt-2 text-ink-2">{card.help}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl font-bold">{site.why.summary}</p>
      </section>

      <section id="dir" className="bg-white py-24 max-md:py-14">
        <div className="mx-auto max-w-wrap px-10 max-md:px-[18px]">
          <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("directions")}</p>
          <h2 className="mt-4 font-display text-h2 font-black">Направления</h2>
          <h3 className="mt-8 font-display text-3xl font-black">Детям</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {directionCards.map((card) => (
              <article key={card.href} className="rounded-card border-[3px] border-ink bg-cream p-5 shadow-card">
                {card.photo ? (
                  <div className="relative mb-4 aspect-[3/2] overflow-hidden rounded-2xl border-[3px] border-ink">
                    <Image src={card.photo} alt={card.photoAlt} fill sizes="(min-width: 1280px) 280px, 50vw" className="object-cover" />
                  </div>
                ) : (
                  <div className="stripes mb-4 grid h-36 place-items-center rounded-2xl text-center text-sm font-black text-white">Фото даст клуб</div>
                )}
                <h3 className="font-display text-2xl font-black">{card.nav}</h3>
                <p className="mt-2 text-sm">{card.card}</p>
                <p className="mt-2 text-sm font-extrabold">{card.ages}</p>
                <Link href={card.href} className="mt-3 inline-flex min-h-11 items-center font-black text-blue underline">
                  Подробнее
                </Link>
              </article>
            ))}
          </div>
          <h3 className="mt-10 font-display text-3xl font-black">Взрослым</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <article className="rounded-card border-[3px] border-ink bg-white p-5 shadow-card">
              <h3 className="font-display text-2xl font-black">Айкидо</h3>
              <p className="mt-2">Группа по выходным. {formatRub(prices.adults)} в месяц. Дни клуб ещё назовёт.</p>
              <Link href="/adults#aikido" className="mt-3 inline-flex min-h-11 items-center font-black text-blue underline">
                Подробнее
              </Link>
            </article>
            <article className="rounded-card border-[3px] border-ink bg-white p-5 shadow-card">
              <span className="rounded-pill border-2 border-ink bg-sun px-2 py-0.5 text-xs font-black">Идёт набор</span>
              <h3 className="mt-2 font-display text-2xl font-black">Ушу для взрослых</h3>
              <p className="mt-2">Предварительная запись, пока нет даты старта. {formatRub(prices.adults)} в месяц.</p>
              <SignupButton kind="waitlist" audience="adult" direction="wushu-adult" placement="direction" className="mt-3 inline-flex h-12 items-center rounded-btn border-[2.5px] border-ink bg-orange px-4 font-black text-ink shadow-btn-main">
                Записаться в группу
              </SignupButton>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y-[3px] border-ink bg-white py-24 max-md:py-14">
        <div className="mx-auto max-w-wrap px-10 max-md:px-[18px]">
          <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("ages")}</p>
          <h2 className="mt-4 font-display text-h2 font-black">
            Своя программа
            <br />
            <span className="text-pink">для каждого возраста.</span>
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {ageGroups.items.map((card) => (
              <article key={card.id} className={`flex min-h-[420px] flex-col rounded-card border-[3px] border-ink p-6 shadow-card max-md:shadow-card-sm ${tint[card.tint]}`}>
                <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-ink text-sm font-black text-white">{card.number}</span>
                <p className="mt-4 font-display text-[52px] font-black leading-none max-md:text-[42px]">{card.ages}</p>
                <h3 className="mt-4 font-display text-[22px] font-extrabold">{card.title}</h3>
                <p className="mt-2 text-[14.5px] text-ink-3">{card.text}</p>
                <div className="mt-auto border-t-2 border-dashed border-ink/40 pt-3 text-sm font-extrabold">
                  Занятие {card.duration} · группа {card.size}
                  <Link href={card.scheduleHref} className="mt-2 block text-blue underline">
                    Расписание этой группы →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <Link href="/adults" className="mt-6 inline-flex min-h-11 items-center font-black text-blue underline">
            Взрослым: айкидо и ушу, идёт набор →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-wrap px-10 py-24 max-md:px-[18px] max-md:py-14">
        <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("lessons")}</p>
        <h2 className="mt-4 font-display text-h2 font-black">Как проходит занятие</h2>
        <ol className="mt-6 grid gap-3 md:grid-cols-4">
          {lessonPlan.parts.map((part) => (
            <li key={part.id} className="rounded-card border-[3px] border-ink bg-white p-4 shadow-card-sm">
              <b>{part.title}</b>
              <p className="mt-1 text-sm font-extrabold">{part.time}</p>
            </li>
          ))}
        </ol>
        <SignupButton placement="direction" className="mt-6 inline-flex h-14 items-center rounded-btn border-[2.5px] border-ink bg-orange px-6 font-black text-ink shadow-btn-main">
          Записаться
        </SignupButton>
      </section>

      <section id="progress" className="scroll-mt-28 bg-blue-mist py-24 max-md:py-14">
        <div className="mx-auto max-w-wrap px-10 text-center max-md:px-[18px]">
          <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("progress")}</p>
          <h2 className="mt-4 font-display text-h2 font-black">Видимый прогресс</h2>
          <div className="mx-auto mt-6 max-w-3xl">
            <BeltList title={belts.title} items={belts.items} />
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white max-md:py-14">
        <div className="mx-auto max-w-wrap px-10 max-md:px-[18px]">
          <p className="inline-flex rounded-pill bg-sun px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-ink">{sectionLabel("progress")}</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <h2 className="font-display text-h2 font-black text-white">
              Наши чемпионы
              <br />
              <span className="text-sun">растут в клубе.</span>
            </h2>
            {championsDoc.note ? <p className="text-[#D6D8F5]">{championsDoc.note}</p> : null}
          </div>
          {featured.length ? (
            <ChampionCards items={featured} />
          ) : (
            <p className="mt-6">
              <span className="ph">Карточки появятся, когда будут согласия на имя и фото.</span>
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <SignupButton placement="champions" className="inline-flex h-14 items-center rounded-btn border-[2.5px] border-ink bg-orange px-6 font-black text-ink shadow-btn-main">
              Записаться
            </SignupButton>
            <Link href="/champions" className="inline-flex h-14 items-center rounded-btn border-[2.5px] border-white px-6 font-black text-white shadow-on-ink">
              Весь зал славы
            </Link>
          </div>
        </div>
      </section>

      {motivationOn ? (
        <section className="mx-auto max-w-wrap px-10 py-16 max-md:px-[18px]">
          <h2 className="font-display text-3xl font-black">Ещё мотивация</h2>
          {motivation.effortPatches ? <p className="mt-3">{motivation.patchesText}</p> : null}
          {motivation.yearEndUniform ? <p className="mt-3">{motivation.uniformText}</p> : null}
        </section>
      ) : null}

      <section className="mx-auto max-w-wrap px-10 py-24 max-md:px-[18px] max-md:py-14">
        <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("coaches")}</p>
        <h2 className="mt-4 font-display text-h2 font-black">
          Люди, которые помогают
          <br />
          <span className="text-pink">полюбить спорт.</span>
        </h2>
        <p className="mt-4 max-w-xl text-ink-2">{coaches.length ? "Тренеры клуба «Veni Vidi Vici»: внимание к каждому ребёнку, посильная нагрузка и интерес к занятиям." : null}</p>
        <div className="mx-auto mt-8 grid w-full max-w-3xl items-start gap-4 sm:grid-cols-2 xl:max-w-none xl:grid-cols-4">
          {coaches.filter((coach) => coach.home).map((coach) => {
            const groups = coach.groupIds.map((id) => groupById(id)).filter((group) => group !== undefined);
            return (
            <article key={coach.id} className="overflow-hidden rounded-card border-[3px] border-ink bg-white shadow-card">
              <div className="relative aspect-[4/5] bg-ink">
                {coach.photo ? (
                  <Image src={coach.photo} alt={coach.name} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 28rem, 100vw" className="object-cover object-[center_18%]" />
                ) : (
                  <div className="grid h-full place-items-center bg-blue text-center font-black text-white">Силуэт · единый фон</div>
                )}
              </div>
              <div className="border-t-[3px] border-ink p-3">
                <h3 className="font-display text-lg font-extrabold">{coach.name}</h3>
                {coach.title ? <p className="mt-1 text-sm">{coach.title}</p> : null}
                <CoachPlaque
                  about={coach.about}
                  fullName={coach.fullName}
                  facts={coach.facts}
                  lines={[
                    ...groups.map((group) => `${directionLabel(group.direction)} · ${group.name}, ${group.ages}`),
                    `${coach.days}, ${coach.time}`,
                  ]}
                />
                <SignupButton
                  placement="coach"
                  kind={coach.direction === "wushu-adult" ? "waitlist" : "coach"}
                  audience={coach.audience === "adult" ? "adult" : "child"}
                  direction={coach.direction}
                  coachId={coach.id}
                  coachName={coach.name}
                  goal="coach_signup"
                  className="mt-3 flex h-11 w-full items-center justify-center rounded-btn border-[2.5px] border-ink bg-white font-black shadow-btn-alt"
                >
                  Записаться к тренеру
                </SignupButton>
              </div>
            </article>
            );
          })}
        </div>
      </section>

      <section id="price" className="bg-white py-24 max-md:py-14">
        <div className="mx-auto max-w-wrap px-10 max-md:px-[18px]">
          <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("prices")}</p>
          <h2 className="mt-4 font-display text-h2 font-black">Клуб в цифрах</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <li key={item.label} className="rounded-card border-[3px] border-ink bg-cream p-4 shadow-card-sm">
                <b className="font-display text-3xl font-black">{item.value}</b>
                <p>{item.label}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 font-display text-3xl font-black">Цены</h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <article className="rounded-card border-[3px] border-ink bg-sun p-6 shadow-card">
              <h3 className="font-display text-3xl font-black">{prices.subscriptionCard.title}</h3>
              <p className="mt-2 font-display text-5xl font-black">{formatRub(prices.subscription)}</p>
              <p className="mt-2">{prices.subscriptionCard.note}</p>
              <p className="mt-2 font-extrabold">
                Многодетным −{prices.largeFamilyDiscountPercent}%: {formatRub(family)}
              </p>
              <p className="mt-2 font-extrabold">
                На второго ребёнка −{prices.secondChildDiscountPercent}%: {formatRub(secondChild)}
              </p>
              <p className="mt-2 font-extrabold">
                {prices.friend.title} −{prices.friend.percent}% на месячный абонемент: {formatRub(largeFamilyPrice(prices.subscription, prices.friend.percent))}
              </p>
            </article>
            <article className="rounded-card border-[3px] border-ink bg-white p-6 shadow-card">
              <h3 className="font-display text-2xl font-black">Группа 3+, взрослым и брейкданс</h3>
              <p className="mt-2 font-extrabold">Группа 3+: {formatRub(prices.group3)} в месяц</p>
              <p className="mt-2 font-extrabold">Айкидо и ушу для взрослых: {formatRub(prices.adults)} в месяц</p>
              <BreakdancePrices />
            </article>
          </div>
          <h3 className="mt-10 font-display text-3xl font-black">Расписание</h3>
          <div className="mt-4">
            <Image
              src={scheduleDoc.poster.src}
              alt={scheduleDoc.poster.alt}
              width={scheduleDoc.poster.width}
              height={scheduleDoc.poster.height}
              sizes="(max-width: 760px) 100vw, 1080px"
              className="mx-auto h-auto w-full max-w-[1080px]"
            />
            <p className="mt-4 max-w-3xl font-extrabold">{scheduleDoc.breakdanceNote}</p>
            <Link href="/schedule" className="mt-4 inline-flex min-h-11 items-center font-black text-blue underline">
              Всё расписание
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-wrap px-10 py-24 max-md:px-[18px] max-md:py-14">
        <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("progress")}</p>
        <h2 className="mt-4 font-display text-h2 font-black">Соревнования, фестивали, мероприятия и сборы</h2>
        <h3 className="mt-8 font-display text-3xl font-black">Афиша мероприятий</h3>
        <ul className="mt-4 flex flex-wrap items-start gap-4">
          {eventHub.afisha.map((poster) => {
            const tallest = Math.max(...eventHub.afisha.map((item) => item.height / item.width));
            const scale = (poster.width / poster.height) * tallest;
            return (
              <li
                key={poster.src}
                className="w-[calc((100%-1rem)/3*var(--poster-scale)+6px*(1-var(--poster-scale)))] md:w-[calc((100%-1rem)/6*var(--poster-scale)+6px*(1-var(--poster-scale)))]"
                style={{ "--poster-scale": scale } as CSSProperties}
              >
                <Link href={poster.href} className="block overflow-hidden rounded-card border-[3px] border-ink bg-white shadow-card">
                  <Image src={poster.src} alt={poster.alt} width={poster.width} height={poster.height} className="h-auto w-full" />
                </Link>
              </li>
            );
          })}
        </ul>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {eventHub.blocks.map((block, index) => (
            <li key={block.href}>
              <Link href={block.href} className={`flex h-full min-h-40 flex-col justify-between rounded-card border-[3px] border-ink p-4 shadow-card ${tint[block.tint] ?? "bg-white"}`}>
                <span className="text-xs font-extrabold tracking-[0.14em]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl font-black leading-tight">{block.title}</h3>
                <span className="font-black">На страницу →</span>
              </Link>
            </li>
          ))}
        </ul>
        <TrackLink href="/events" goal="calendar_all" className="mt-6 inline-flex min-h-11 items-center font-black text-blue underline">
          Весь календарь
        </TrackLink>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-wrap px-10 max-md:px-[18px]">
          <h2 className="font-display text-h2 font-black">Видео</h2>
          <div className="mt-6">
            <VideoGrid items={videos} />
          </div>
        </div>
      </section>

      <section id="rev" className="bg-blue-mist py-24 max-md:py-14">
        <div className="mx-auto max-w-wrap px-10 max-md:px-[18px]">
          <p className="inline-flex rounded-pill bg-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">{sectionLabel("trust")}</p>
          <h2 className="mt-4 font-display text-h2 font-black">Отзывы</h2>
          <a href={reviewsDoc.yandex.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-rate border-[3px] border-ink bg-white p-4 shadow-rate">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-[#FC3F1D] font-black text-white">Я</span>
            <span>
              <b className="font-display text-3xl">
                <span className="text-[#FFB400]" aria-hidden="true">★ </span>
                {reviewsDoc.yandex.scoreLabel}
              </b>
              <span className="block text-sm">{reviewsDoc.yandex.countLabel} оценок на Яндекс Картах</span>
            </span>
          </a>
          <ReviewsRail items={yandexItems} />
          <a href={reviewsDoc.yandex.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center font-black text-blue underline">
            Все отзывы на Яндекс Картах
          </a>
          <div id="channels" className="mt-10 max-w-3xl scroll-mt-28">
            <h2 className="font-display text-3xl font-black">Наши каналы</h2>
            <p className="mt-2">Новости клуба, расписание турниров, фото и видео с тренировок.</p>
            <MessengerLinks channel large className="mt-4" />
          </div>
        </div>
      </section>

      <section id="quiz" className="mx-auto grid max-w-wrap gap-8 px-10 py-24 max-md:px-[18px] max-md:py-14 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-h2 font-black">Подберём группу</h2>
          <p className="mt-3">Четыре шага: для кого, возраст, направление, контакты. Для взрослого возраст ребёнка не спрашиваем.</p>
        </div>
        <Quiz />
      </section>

      <section className="mx-auto max-w-wrap px-10 pb-16 max-md:px-[18px]">
        <h2 className="font-display text-h2 font-black">Вопросы</h2>
        <div className="mt-6">
          <FaqList items={faq} />
        </div>
      </section>

      <section className="bg-blue-mist px-10 py-16 max-md:px-[18px]">
        <div className="relative mx-auto max-w-wrap overflow-hidden rounded-cta border-4 border-ink bg-blue p-10 text-white shadow-cta max-md:rounded-[30px] max-md:p-6 max-md:shadow-card">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-deep" aria-hidden="true" />
          <p className="relative inline-flex rounded-pill bg-sun px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-ink">{sectionLabel("start")}</p>
          <div className="relative mt-4 grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-display text-[clamp(2.375rem,1.6rem+2.4vw,4.75rem)] font-black leading-[1.04] text-white">
                {offer.finalTitleLead}
                <br />
                <span className="text-sun">{offer.finalTitleAccent}</span>
              </h2>
              <p className="mt-4 max-w-xl text-[#EEF2FF]">{offer.finalText}</p>
            </div>
            <SignupButton placement="footer" className="inline-flex h-16 items-center rounded-btn border-[3px] border-ink bg-sun px-6 font-black uppercase text-ink shadow-[0_6px_0_#1D1A5E]">
              Записаться →
            </SignupButton>
          </div>
        </div>
      </section>

      <section id="cont" className="mx-auto grid max-w-wrap gap-8 px-10 py-16 max-md:px-[18px] lg:grid-cols-2">
        <div>
          <h2 className="font-display text-h2 font-black">Контакты</h2>
          <p className="mt-3 font-extrabold">{site.address.full}</p>
          <TrackLink href={`tel:${site.phoneTel}`} goal="phone_click" className="mt-2 inline-flex font-display text-2xl font-black">
            {site.phoneDisplay}
          </TrackLink>
          <ContactSocial className="mt-4" />
          <ul className="mt-4 grid gap-2 text-sm">
            {site.metro.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
        <MapEmbed mapsUrl={site.mapsUrl} />
      </section>

      <section aria-label="Идёт набор" className="mx-auto max-w-wrap px-10 pb-16 pt-4 max-md:px-[18px]">
        <OpeningsList className="max-w-xl" />
      </section>
    </div>
  );
}

function OpeningsList({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="recruit-blink inline-flex rounded-pill border-[3px] border-ink bg-sun px-4 py-1.5 font-display text-lg font-black text-ink shadow-card-sm">
        {site.hero.openingsLabel}
      </p>
      <ul className="mt-3 grid gap-2">
        {site.hero.openings.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border-[3px] border-ink bg-white px-3 py-1.5 shadow-card-sm">
              <span className="font-extrabold">{item.name}</span>
              <span className="shrink-0 rounded-pill bg-mint px-2.5 py-0.5 text-sm font-black text-ink">{item.places}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BeltList({ title, items }: { title: string; items: { id: string; name: string; result: string }[] }) {
  return (
    <div>
      <h3 className="font-display text-2xl font-black">{title}</h3>
      <ol className="mt-3 grid gap-2 text-left">
        {items.map((item) => (
          <li key={item.id} className="rounded-card border-[3px] border-ink bg-white p-3">
            <b>{item.name}</b>
            <p className="text-sm">{item.result}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
