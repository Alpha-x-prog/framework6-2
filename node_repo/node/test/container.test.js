import test from "node:test";
import assert from "node:assert/strict";
import { Container } from "../src/container.js";

test("Singleton возвращает один и тот же объект", () => {
  const c = new Container();
  c.addSingleton("svc", () => ({ value: Math.random() }));
  const a = c.get("svc");
  const b = c.get("svc");
  assert.strictEqual(a, b);
});

test("Transient возвращает разные объекты", () => {
  const c = new Container();
  c.addTransient("svc", () => ({ value: Math.random() }));
  const a = c.get("svc");
  const b = c.get("svc");
  assert.notStrictEqual(a, b);
});
