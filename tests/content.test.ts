import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function readJson(path: string) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
}

function filesIn(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return filesIn(full);
    return [full];
  });
}

test("age columns and schedule groups stay explicit", () => {
  const columns = readJson("../content/age-groups.json");
  assert.deepEqual(
    columns.items.map((item: { ages: string }) => item.ages),
    ["3+", "6–10", "10–14", "15+"],
  );
  assert.equal(columns.note, "");
  const groups = readJson("../content/groups.json");
  const ages = (direction: string) =>
    groups.items.filter((item: { direction: string }) => item.direction === direction).map((item: { ages: string }) => item.ages);
  assert.deepEqual(ages("wushu"), ["6–10", "10–14", "15+"]);
  assert.deepEqual(ages("acrobatics"), ["6–9", "10–13", "14–16"]);
  assert.deepEqual(ages("group-3plus"), ["3+"]);
});

test("visible progress lists wushu, acrobatics and breakdance once", () => {
  const belts = readJson("../content/belts.json");
  assert.equal(belts.title, "Ушу Акробатика Брейкданс");
  assert.deepEqual(
    belts.items.map((item: { name: string }) => item.name),
    ["Старт", "База", "Техника", "Дальше"],
  );
});

test("schedule and coaches point at real groups", () => {
  const groups = readJson("../content/groups.json");
  const ids = new Set(groups.items.map((item: { id: string }) => item.id));
  const schedule = readJson("../content/schedule.json");
  const coaches = readJson("../content/coaches.json");
  for (const lesson of schedule.items) assert.equal(ids.has(lesson.groupId), true);
  for (const coach of coaches.items) {
    for (const groupId of coach.groupIds) assert.equal(ids.has(groupId), true);
  }
  const founder = coaches.items.find((item: { id: string }) => item.id === "founder");
  const site = readJson("../content/site.json");
  assert.equal(founder.photo, "/photos/coach-pyatykh-cup.jpg");
  assert.equal(founder.width, 1024);
  assert.equal(founder.height, 576);
  assert.equal(site.founder.photo, "/photos/coach-pyatykh-cup.jpg");
  assert.equal(site.founder.width, 1024);
  assert.equal(site.founder.height, 576);
});

test("prices, contacts and required blocks match the brief", () => {
  const prices = readJson("../content/prices.json");
  const offer = readJson("../content/offer.json");
  const site = readJson("../content/site.json");
  const faq = readJson("../content/faq.json");
  const videos = readJson("../content/videos.json");
  const reviews = readJson("../content/reviews.json");
  const districts = readJson("../content/districts.json");
  assert.equal(prices.subscription, 9000);
  assert.equal(prices.breakdance.monthHour, 8000);
  assert.equal(prices.breakdance.monthTwoHour, 9000);
  assert.equal(prices.breakdance.dropInHour, 2300);
  assert.equal(prices.breakdance.dropInTwoHour, 3000);
  assert.equal(prices.adults, 8000);
  assert.equal(prices.friend.title, "Приведи друга");
  assert.equal(prices.friend.percent, 50);
  assert.equal(prices.friend.note.includes("не указываем"), false);
  assert.equal(prices.group3, 5000);
  assert.equal(offer.mainCondition, "При посещении 8 занятий в первый месяц, для новых учеников.");
  assert.equal(offer.bullets[2], "Вернём деньги за первый месяц, если не подойдёт (по условиям гарантии)");
  assert.equal(
    offer.conditionsNote,
    "Гарантия действует для новых учеников при посещении 8 занятий в первый месяц. Если ребёнок заболел, первый месяц продлевается по справке. Заявление на возврат подаётся в течение 7 дней после окончания первого месяца, деньги возвращаем в течение 10 дней.",
  );
  assert.equal(offer.guaranteeHref, "/oferta#guarantee");
  assert.equal(offer.conditionsNote.includes("ещё утверждает"), false);
  const oferta = readJson("../content/oferta.json");
  const guarantee = oferta.blocks.find((block: { id?: string }) => block.id === "guarantee");
  assert.equal(oferta.blocks[oferta.blocks.indexOf(guarantee) + 1].text, offer.conditionsNote);
  assert.match(prices.subscriptionCard.note, /8 занятий в первый месяц/);
  assert.match(offer.finalText, /8 занятий в первый месяц/);
  assert.equal(prices.largeFamilyDiscountPercent, 11);
  assert.equal(prices.secondChildDiscountPercent, 5);
  assert.equal(site.phoneDisplay, "+7 (977) 880-25-71");
  assert.match(site.address.full, /Маршала Жукова, 51/);
  assert.equal(site.hero.h1, "Ушу, акробатика, брейкданс и айкидо для детей и взрослых с 3 лет в СЗАО");
  assert.equal(site.hero.h1.endsWith(site.hero.h1Accent), true);
  assert.match(site.hero.subtitle, /брейкданс/);
  assert.match(site.hero.subtitle, /айкидо/);
  assert.match(site.hero.subtitle, /взрослых/);
  assert.deepEqual(
    site.why.cards.map((card: { problem: string; help: string }) => [card.problem, card.help]),
    [
      ["Физическое развитие", "Родители понимают необходимость физически развивать тело своего ребёнка."],
      [
        "Чтобы сформировать характер и дисциплину",
        "Регулярные посещения занятий вырабатывают у ребёнка привычку к труду, которая очень пригодится в жизни.",
      ],
      [
        "Энергия через край",
        "На занятии энергия уходит в дело: разминка, короткое задание, повтор. В младших группах темп частый.",
      ],
      ["Не вытащить из телефона", "В зале телефон не нужен. Ребёнок занят вместе с группой своего возраста."],
    ],
  );
  assert.deepEqual(
    faq.items.map((item: { question: string }) => item.question),
    [
      "Это профессиональный спорт?",
      "Ребёнку три года — не рано ли заниматься?",
      "Что взять на первое занятие?",
      "Можно ли родителям смотреть тренировку?",
      "Где проходят занятия?",
      "Как записаться?",
      "Можно ли ходить и на ушу, и на акробатику?",
    ],
  );
  assert.equal(
    faq.items.find((item: { id: string }) => item.id === "pro")?.answer,
    "Нет, у нас любительская секция в формате дополнительного образования. Но если ребёнок показывает высокие результаты, клуб помогает ему выходить на большие спортивные арены.",
  );
  assert.equal(
    faq.items.find((item: { id: string }) => item.id === "where")?.answer,
    "В одном зале: Москва, Хорошёво-Мнёвники, пр-т Маршала Жукова, 51.",
  );
  assert.equal(
    faq.items.find((item: { id: string }) => item.id === "signup")?.answer.includes("ВКонтакте"),
    true,
  );
  assert.deepEqual(
    videos.items.map((item: { title: string }) => item.title),
    [
      "Тренировки малышей 3+",
      "Тренировки по акробатике",
      "Тренировки по ушу",
      "Тренировки по брейкдансу",
      "Турниры по акробатике",
      "Турниры по ушу",
      "Летние сборы",
      "Зимние сборы",
    ],
  );
  const group3Video = videos.items.find((item: { id: string }) => item.id === "group3");
  assert.equal(group3Video?.src, "/video/group3-training.mp4");
  const breakVideo = videos.items.find((item: { id: string }) => item.id === "break-training");
  assert.equal(breakVideo?.src, "/video/break-training-sound.mp4");
  assert.equal(breakVideo?.poster, "/video/break-training.jpg");
  assert.equal(breakVideo?.duration, "0:59");
  const acroTournaments = videos.items.find((item: { id: string }) => item.id === "acro-tournaments");
  assert.equal(acroTournaments?.src, "/video/acro-tournaments-sound.mp4");
  assert.equal(acroTournaments?.poster, "/video/acro-tournaments.jpg");
  assert.equal(acroTournaments?.duration, "0:35");
  const wushuTournaments = videos.items.find((item: { id: string }) => item.id === "wushu-tournaments");
  assert.equal(wushuTournaments?.src, "/video/wushu-tournaments-sound.mp4");
  assert.equal(wushuTournaments?.poster, "/video/wushu-tournaments.jpg");
  assert.equal(wushuTournaments?.duration, "2:55");
  const summerCamp = videos.items.find((item: { id: string }) => item.id === "summer-camp");
  assert.equal(summerCamp?.src, "/video/summer-camp.mp4");
  assert.equal(summerCamp?.poster, "/video/summer-camp.jpg");
  assert.equal(summerCamp?.duration, "1:31");
  const winterCamp = videos.items.find((item: { id: string }) => item.id === "winter-camp");
  assert.equal(winterCamp?.src, "/video/winter-camp.mp4");
  assert.equal(winterCamp?.poster, "/video/winter-camp.jpg");
  assert.equal(winterCamp?.duration, "1:23");
  for (const src of [
    "/video/group3-training.mp4",
    "/video/break-training-sound.mp4",
    "/video/acro-tournaments-sound.mp4",
    "/video/wushu-tournaments-sound.mp4",
    "/video/summer-camp.mp4",
    "/video/winter-camp.mp4",
  ]) {
    const file = readFileSync(join(root, "public", src));
    assert.equal(file.includes(Buffer.from("mp4a")), true, src);
  }
  assert.equal(reviews.yandex.score, 5);
  assert.equal(reviews.yandex.scoreLabel, "5,0");
  assert.equal(reviews.yandex.ratingCount, 70);
  assert.equal(reviews.yandex.reviewCount, 60);
  assert.equal(reviews.yandex.countLabel, "70");
  assert.deepEqual(
    site.hero.openings.map((item: { name: string; places: string }) => `${item.name}: ${item.places}`),
    [
      "Ушу для взрослых: 5 мест",
      "Айкидо для взрослых: 2 места",
      "Раннее развитие 3+: 4 места",
      "Ушу младшая группа: 2 места",
      "Акробатика младшая группа: 2 места",
    ],
  );
  assert.equal(reviews.yandex.items.length, reviews.yandex.reviewCount);
  assert.ok(reviews.yandex.items.every((item: { name: string; date: string; url: string; visible: boolean }) => item.visible && item.name && item.date && item.url));
  assert.equal(districts.items.filter((item: { published: boolean }) => item.published).length, 0);
  const directions = readJson("../content/directions.json");
  assert.match(directions.wushu.h1, /Хорошёво-Мнёвниках, пр-т Маршала Жукова, 51/);
  assert.match(directions.acrobatics.h1, /Хорошёво-Мнёвниках, пр-т Маршала Жукова, 51/);
  assert.match(directions.breakdance.h1, /Хорошёво-Мнёвниках, пр-т Маршала Жукова, 51/);
  assert.match(directions.wushu.lead, /восточных единоборств/);
  assert.match(directions.acrobatics.lead, /грации, силы и координации/);
  assert.match(directions.breakdance.lead, /Олимпийских игр/);
  assert.match(directions.breakdance.lead, /1 час или 2 часа/);
  assert.match(directions.breakdance.lead, /2 300 ₽/);
  const breakGroup = readJson("../content/groups.json").items.find((item: { id: string }) => item.id === "breakdance");
  assert.equal(breakGroup.duration, "1 час или 2 часа");
  assert.equal(directions.breakdance.lead.includes("подтвердит"), false);
  assert.equal(directions.wushu.club.length, 7);
  assert.equal(directions.acrobatics.club.length, 5);
  assert.match(directions.group3.h1, /Хорошёво-Мнёвниках, пр-т Маршала Жукова, 51/);
  const sections = readJson("../content/sections.json");
  assert.equal(sections.items.find((item: { id: string }) => item.id === "ages").label, "03 / ВОЗРАСТ");
  assert.equal(sections.items.find((item: { id: string }) => item.id === "start").label, "09 / СТАРТ");
});

test("homepage hall of fame shows four named candidates and no source note", () => {
  const champions = readJson("../content/champions.json");
  const featured = champions.items.filter((item: { featured: boolean }) => item.featured).map((item: { name: string }) => item.name);
  assert.deepEqual(featured, ["Кирилл Б.", "Влад П.", "Алексей Ф.", "Артем А."]);
  assert.equal(champions.note, "");
  assert.equal(champions.items.length, 15);
  const withoutPhoto = champions.items.filter((item: { photo: string | null }) => !item.photo).map((item: { name: string }) => item.name);
  assert.deepEqual(withoutPhoto, ["Георг К.", "Егор С."]);
  for (const item of champions.items) {
    if (item.photo) assert.match(item.photo, /^\/champions\/[a-z-]+\.webp$/);
  }
});

test("home page links to the club history page", () => {
  const home = readFileSync(new URL("../components/home-view.tsx", import.meta.url), "utf8");
  const historyAt = home.indexOf('id="history"');
  const tasksAt = home.indexOf('id="why"');
  assert.ok(historyAt > 0 && tasksAt > historyAt);
  assert.equal(home.includes('href="/club-history"'), true);
  assert.equal(home.includes("Вся история"), true);
});

test("public copy does not revive closed halls, other sports or old prices", () => {
  const forbidden = ["вершинин", "каратэ", "карате", "железняк", "капоэйр", "бесплатн", "пробн", "3300", "4200", "4400", "5500"];
  const roots = ["content", "app", "components", "lib"].map((dir) => join(root, dir));
  const hits: string[] = [];
  for (const dir of roots) {
    for (const file of filesIn(dir)) {
      if (!/\.(json|ts|tsx|css|md)$/.test(file)) continue;
      if (/[/\\]content[/\\]legal[/\\]/.test(file)) continue;
      const text = readFileSync(file, "utf8").toLowerCase();
      for (const word of forbidden) {
        if (text.includes(word)) hits.push(`${file}: ${word}`);
      }
    }
  }
  assert.deepEqual(hits, []);
});

test("camp gatherings link points at the LetoLegend VK group", () => {
  const camps = readJson("../content/camps.json");
  assert.equal(camps.vk, "https://vk.ru/letolegend");
  assert.equal(camps.vkLabel, "Группа сборов ВК");
  const page = readFileSync(new URL("../app/sbory/page.tsx", import.meta.url), "utf8");
  assert.match(page, /camps\.vkLabel/);
  assert.equal(page.includes("Группа лагеря"), false);
  assert.equal(camps.title, "Детские спортивные сборы");
  const hits: string[] = [];
  for (const dir of ["content", "app", "components", "lib"].map((name) => join(root, name))) {
    for (const file of filesIn(dir)) {
      if (!/\.(json|ts|tsx|css|md)$/.test(file)) continue;
      if (readFileSync(file, "utf8").toLowerCase().includes("лагер")) hits.push(file);
    }
  }
  assert.deepEqual(hits, []);
});
