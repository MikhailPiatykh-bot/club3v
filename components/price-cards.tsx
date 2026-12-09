import Link from "next/link";
import { offer, prices } from "@/lib/content";
import { formatRub, largeFamilyPrice } from "@/lib/money";

export function BreakdancePrices() {
  return (
    <>
      <p className="mt-2 font-extrabold">Брейкданс, 4 занятия по 1 часу: {formatRub(prices.breakdance.monthHour)}</p>
      <p className="mt-2 font-extrabold">Брейкданс, 4 занятия по 2 часа: {formatRub(prices.breakdance.monthTwoHour)}</p>
      <p className="mt-2 font-extrabold">Брейкданс, разовое 1 час: {formatRub(prices.breakdance.dropInHour)}</p>
      <p className="mt-2 font-extrabold">Брейкданс, разовое 2 часа: {formatRub(prices.breakdance.dropInTwoHour)}</p>
      <p className="mt-2">Можно на 2 часа.</p>
    </>
  );
}

export function PriceCards() {
  const family = largeFamilyPrice(prices.subscription, prices.largeFamilyDiscountPercent);
  const secondChild = largeFamilyPrice(prices.subscription, prices.secondChildDiscountPercent);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <article className="rounded-card border-[3px] border-ink bg-sun p-6 shadow-card">
        <h3 className="font-display text-3xl font-black">{prices.subscriptionCard.title}</h3>
        <p className="mt-3 font-display text-5xl font-black">{formatRub(prices.subscription)}</p>
        <p className="mt-3">{prices.subscriptionCard.note}</p>
        <p className="mt-2 font-extrabold">
          Многодетным −{prices.largeFamilyDiscountPercent}%: {formatRub(family)}
        </p>
        <p className="mt-2 font-extrabold">
          На второго ребёнка −{prices.secondChildDiscountPercent}%: {formatRub(secondChild)}
        </p>
        <p className="mt-2 font-extrabold">
          {prices.friend.title} −{prices.friend.percent}% на месячный абонемент: {formatRub(largeFamilyPrice(prices.subscription, prices.friend.percent))}
        </p>
        <Link href={offer.guaranteeHref} className="mt-3 inline-flex min-h-11 items-center font-black text-blue underline">
          {offer.guaranteeLabel}
        </Link>
      </article>
      <article className="rounded-card border-[3px] border-ink bg-white p-6 shadow-card">
        <h3 className="font-display text-2xl font-black">Группа 3+, взрослым и брейкданс</h3>
        <p className="mt-3 font-extrabold">Группа 3+: {formatRub(prices.group3)} в месяц</p>
        <p className="mt-2 font-extrabold">Айкидо и ушу для взрослых: {formatRub(prices.adults)} в месяц</p>
        <BreakdancePrices />
      </article>
    </div>
  );
}
