import { PLAN_PRICES } from "../utils/prices";
import { getAddonPrice, getPlanPrice, getTotal } from "./calculateTotal";

describe("Preisberechnung Pläne monatlich", function () {
   test("Arcade", function () {
      expect(getPlanPrice("Arcade", false)).toEqual(PLAN_PRICES.Arcade.monthly);
   });
   test("Advanced", function () {
      expect(getPlanPrice("Advanced", false)).toEqual(PLAN_PRICES.Advanced.monthly);
   });
   test("Pro", function () {
      expect(getPlanPrice("Pro", false)).toEqual(PLAN_PRICES.Pro.monthly);
   });
});

describe("Preisberechnung Pläne jährlich", function () {
   test("Arcade", function () {
      expect(getPlanPrice("Arcade", true)).toEqual(PLAN_PRICES.Arcade.yearly);
   });
   test("Advanced", function () {
      expect(getPlanPrice("Advanced", true)).toEqual(PLAN_PRICES.Advanced.yearly);
   });
   test("Pro", function () {
      expect(getPlanPrice("Pro", true)).toEqual(PLAN_PRICES.Pro.yearly);
   });
});

describe("Randfälle Pläne Standardwerte", function () {
   test("Arcade und nicht jährlich oder monatlich", function () {
      expect(getPlanPrice("Arcade", null)).toEqual(PLAN_PRICES.Arcade.monthly);
   });
   test("Advanced und nicht jährlich oder monatlich", function () {
      expect(getPlanPrice("Advanced", null)).toEqual(PLAN_PRICES.Advanced.monthly);
   });
   test("Pro und nicht jährlich oder monatlich", function () {
      expect(getPlanPrice("Pro", null)).toEqual(PLAN_PRICES.Pro.monthly);
   });

   test("Kein Plan monatlich", function () {
      expect(getPlanPrice("", true)).toEqual(0);
   });
   test("Kein Plan jährlich", function () {
      expect(getPlanPrice("", false)).toEqual(0);
   });
   test("Kein Plan und nicht jährlich oder monatlich", function () {
      expect(getPlanPrice("", null)).toEqual(0);
   });
});

describe("Preisberechnung Add-ons", function () {
   test("Online monatlich", function () {
      expect(getAddonPrice("Online", false)).toEqual(1);
   });
   test("Storage jährlich", function () {
      expect(getAddonPrice("Storage", true)).toEqual(20);
   });
   test("Unbekanntes Add-on", function () {
      expect(getAddonPrice("Foo", false)).toEqual(0);
   });
});

describe("Gesamtpreis", function () {
   test("Arcade ohne Add-ons monatlich", function () {
      expect(getTotal("Arcade", [], false)).toEqual(9);
   });
   test("Advanced mit Online-Service monatlich", function () {
      expect(getTotal("Advanced", ["Online"], false)).toEqual(13);
   });
   test("Pro mit allen Add-ons jährlich", function () {
      expect(getTotal("Pro", ["Online", "Storage", "Custom"], true)).toEqual(200);
   });
});
