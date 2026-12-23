import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { PriceCards } from "@/components/price-cards";
import { prices } from "@/lib/content";
import { formatRub, largeFamilyPrice } from "@/lib/money";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Цены и скидки",
  description: "Цены клуба Veni Vidi Vici: абонемент 9 000 ₽ в месяц, группа 3+ 5 000 ₽ в месяц, брейкданс 8 000 ₽ за 4 занятия по часу и 9 000 ₽ за 4 занятия по 2 часа.",
  path: "/prices",
});

export default function PricesPage() {
  const family = largeFamilyPrice(prices.subscription, prices.largeFamilyDiscountPercent);
  const secondChild = largeFamilyPrice(prices.subscription, prices.secondChildDiscountPercent);

  return (
    <>
      <header className="border-b border-line bg-card">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
          <Breadcrumbs items={[{ name: "Главная", path: "/" }, { name: "Цены", path: "/prices" }]} />
          <h1 className="mt-4 font-display text-4xl leading-tight">Цены и скидки</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">
            Абонемент {formatRub(prices.subscription)} в месяц. Группа 3+: {formatRub(prices.group3)} в месяц. Многодетным −{prices.largeFamilyDiscountPercent}%: {formatRub(family)}. На второго ребёнка −{prices.secondChildDiscountPercent}%: {formatRub(secondChild)}. {prices.friend.title}: −{prices.friend.percent}% на месячный абонемент. Айкидо и ушу для взрослых: {formatRub(prices.adults)} в месяц. Брейкданс: 4 занятия по 1 часу — {formatRub(prices.breakdance.monthHour)}, 4 занятия по 2 часа — {formatRub(prices.breakdance.monthTwoHour)}.
          </p>
        </div>
      </header>
      <section className="mx-auto w-full max-w-6xl px-4 py-10">
        <PriceCards />
        <div className="mt-8 max-w-2xl space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>Брейкданс — по средам. Занятие 1 час или 2 часа: 16:00–17:00 начинающие и дети, 17:00–18:00 и 18:00–19:00 продолжающие.</p>
          <p>
            Разовое занятие брейкданса: 1 час — {formatRub(prices.breakdance.dropInHour)}, 2 часа — {formatRub(prices.breakdance.dropInTwoHour)}.
          </p>
        </div>
      </section>
      <CtaBand placement="prices" />
    </>
  );
}
