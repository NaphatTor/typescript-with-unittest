import assert from "node:assert/strict";
import { test } from "node:test";
import { merge } from "../src/merge.ts";

test("merges three collections in ascending order", () => {
  assert.deepEqual(merge([0, 4, 8], [9, 5, 1], [2, 3, 6]), [0, 1, 2, 3, 4, 5, 6, 8, 9]);
});

test("preserves duplicates within and across collections", () => {
  assert.deepEqual(merge([0, 2, 2], [3, 2, 0], [0, 2]), [0, 0, 0, 2, 2, 2, 2, 3]);
});

test("handles three empty collections", () => {
  assert.deepEqual(merge([], [], []), []);
});

test("handles a descending collection with no ascending collections", () => {
  assert.deepEqual(merge([], [5, 3, 0], []), [0, 3, 5]);
});

test("handles different lengths and exhausted collections", () => {
  assert.deepEqual(merge([1], [2, 0], [3, 4, 5, 9]), [0, 1, 2, 3, 4, 5, 9]);
});

test("leaves the input arrays unchanged", () => {
  // freeze ไว้เพื่อเช็กว่า merge ไม่ได้แก้ arr เดิม
  const first = Object.freeze([0, 4]);
  const second = Object.freeze([8, 2]);
  const third = Object.freeze([1, 3]);
  assert.deepEqual(merge(first, second, third), [0, 1, 2, 3, 4, 8]);
});
