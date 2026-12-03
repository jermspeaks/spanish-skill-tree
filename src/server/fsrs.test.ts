import { describe, expect, it } from "vitest";
import { Rating, State, type Card } from "ts-fsrs";
import { cardToRowFields, newCard, reviewCard, rowToCard, type CardStateRow } from "./fsrs";

const now = new Date("2026-12-03T05:00:00.000Z");

function rowFromCard(card: Card, vocabId = 1, uses = 0): CardStateRow {
  return {
    vocab_id: vocabId,
    uses_count: uses,
    ...cardToRowFields(card),
  };
}

describe("fsrs service", () => {
  it("creates an empty card", () => {
    const card = newCard(now);
    expect(card.state).toBe(State.New);
    expect(card.reps).toBe(0);
    expect(card.due.getTime()).toBe(now.getTime());
  });

  it("row <-> card round-trips", () => {
    const card = newCard(now);
    const row = rowFromCard(card);
    const back = rowToCard(row);
    expect(back.due.getTime()).toBe(card.due.getTime());
    expect(back.state).toBe(card.state);
    expect(back.reps).toBe(card.reps);
    expect(back.last_review).toBeUndefined();
  });

  it("a Good grade schedules a learning card into the future", () => {
    const card = newCard(now);
    const next = reviewCard(card, Rating.Good, now).card;
    expect(next.due.getTime()).toBeGreaterThan(now.getTime());
    expect(next.reps).toBe(1);
    expect(next.state).not.toBe(State.New);
  });

  it("Again keeps the card in learning and schedules soon", () => {
    const card = newCard(now);
    const next = reviewCard(card, Rating.Again, now).card;
    expect(next.due.getTime()).toBeGreaterThan(now.getTime());
    expect(next.due.getTime() - now.getTime()).toBeLessThan(60 * 60 * 1000);
  });

  it("repeated Good reviews grow stability and push the due date out", () => {
    let card = newCard(now);
    let t = now.getTime();
    let previousGap = 0;
    for (let i = 0; i < 4; i++) {
      const next = reviewCard(card, Rating.Good, new Date(t)).card;
      const gap = next.due.getTime() - t;
      expect(gap).toBeGreaterThan(previousGap);
      previousGap = gap;
      card = next;
      t = next.due.getTime();
    }
    expect(card.stability).toBeGreaterThan(1);
  });

  it("Easy schedules longer than Good", () => {
    const card = newCard(now);
    const good = reviewCard(card, Rating.Good, now).card;
    const easy = reviewCard(card, Rating.Easy, now).card;
    expect(easy.due.getTime()).toBeGreaterThanOrEqual(good.due.getTime());
  });
});
