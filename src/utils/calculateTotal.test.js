import { describe, test, expect } from "vitest"
import { getPlanPrice } from "./calculateTotal"


describe("Preisberechnung Pläne monatlich", function () {
   test("Arcade", function () {
      expect(getPlanPrice("Arcade", false)).toEqual(9)
   })
   test("Advanced", function () {
      expect(getPlanPrice("Advanced", false)).toEqual(12)
   })
   test("Pro", function () {
      expect(getPlanPrice("Pro", false)).toEqual(15)
   })
})

describe("Preisberechnung Pläne jährlich", function () {
   test("Arcade", function () {
      expect(getPlanPrice("Arcade", true)).toEqual(90)
   })
   test("Advanced", function () {
      expect(getPlanPrice("Advanced", true)).toEqual(120)
   })
   test("Pro", function () {
      expect(getPlanPrice("Pro", true)).toEqual(150)
   })
})

describe("Randfälle Pläne Standardwerte", function () {
   test("Arcade und nicht jährlich oder monatlich", function () {
      expect(getPlanPrice("Arcade", null)).toEqual(9)
   })
   test("Advanced und nicht jährlich oder monatlich", function () {
      expect(getPlanPrice("Advanced", null)).toEqual(12)
   })
   test("Pro und nicht jährlich oder monatlich", function () {
      expect(getPlanPrice("Pro", null)).toEqual(15)
   })

   test("Kein Plan monatlich", function () {
      expect(getPlanPrice("", true)).toEqual(0)
   })
   test("Kein Plan jährlich", function () {
      expect(getPlanPrice("", false)).toEqual(0)
   })
   test("Kein Plan und nicht jährlich oder monatlich", function () {
      expect(getPlanPrice("", null)).toEqual(0)
   })
})