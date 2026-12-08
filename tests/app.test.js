"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { calculate, percentage, convert } = require("../app.js");

test("calculator supports four arithmetic operations", () => {
  assert.equal(calculate(8, 2, "add"), 10);
  assert.equal(calculate(8, 2, "subtract"), 6);
  assert.equal(calculate(8, 2, "multiply"), 16);
  assert.equal(calculate(8, 2, "divide"), 4);
});
test("calculator rejects division by zero and unknown operations", () => {
  assert.throws(() => calculate(1, 0, "divide"), /zero/);
  assert.throws(() => calculate(1, 2, "power"), /Unsupported/);
});
test("numeric functions reject NaN and infinity", () => {
  assert.throws(() => calculate("abc", 1, "add"), /finite/);
  assert.throws(() => percentage(Infinity, 10), /finite/);
});
test("percentage calculates a portion", () => {
  assert.equal(percentage(800, 15), 120);
  assert.equal(percentage(250, 0), 0);
});
test("length conversion uses exact metre factors", () => {
  assert.equal(convert(1, "length", "km", "m"), 1000);
  assert.equal(convert(1, "length", "m", "cm"), 100);
  assert.equal(convert(1, "length", "ft", "m"), 0.3048);
});
test("weight conversion supports kg, g and lb", () => {
  assert.equal(convert(1, "weight", "kg", "g"), 1000);
  assert.equal(convert(1, "weight", "kg", "lb"), 1 / 0.45359237);
});
test("temperature conversion handles C, F and K", () => {
  assert.equal(convert(0, "temperature", "C", "F"), 32);
  assert.equal(convert(32, "temperature", "F", "C"), 0);
  assert.equal(convert(0, "temperature", "C", "K"), 273.15);
});
test("temperature rejects values below absolute zero", () => {
  assert.throws(() => convert(-274, "temperature", "C", "K"), /absolute zero/);
});
test("data conversion uses binary 1024 units", () => {
  assert.equal(convert(1, "data", "GB", "MB"), 1024);
  assert.equal(convert(1024, "data", "KB", "MB"), 1);
});
test("converter rejects unsupported units", () => {
  assert.throws(() => convert(1, "length", "mile", "m"), /Unsupported/);
  assert.throws(() => convert(1, "unknown", "a", "b"), /Unsupported/);
});
