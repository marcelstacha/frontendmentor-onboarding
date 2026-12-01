import { isMailValid, isNameValid, isPhoneValid } from "./inputValidation";

describe("Name", function () {
   test("Vor- und Nachname", function () {
      expect(isNameValid("Peter Otto")).toBe(true);
   });
   test("Doppelname mit Bindestrich", function () {
      expect(isNameValid("Anna-Lena")).toBe(true);
   });
   test("Umlaute", function () {
      expect(isNameValid("Jürgen Möller")).toBe(true);
   });
   test("Leer", function () {
      expect(isNameValid("")).toBe(false);
   });
   test("Nur ein Buchstabe", function () {
      expect(isNameValid("P")).toBe(false);
   });
   test("Bindestrich am Ende", function () {
      expect(isNameValid("Peter-")).toBe(false);
   });
   test("Doppelter Bindestrich", function () {
      expect(isNameValid("Anna--Lena")).toBe(false);
   });
   test("Doppeltes Leerzeichen", function () {
      expect(isNameValid("Peter  Otto")).toBe(false);
   });
});

describe("E-Mail", function () {
   test("Gültige Adresse", function () {
      expect(isMailValid("marcel@gmail.de")).toBe(true);
   });
   test("Leer", function () {
      expect(isMailValid("")).toBe(false);
   });
   test("Ohne @", function () {
      expect(isMailValid("marcel")).toBe(false);
   });
   test("Ohne Punkt in der Domain", function () {
      expect(isMailValid("marcel@gmail")).toBe(false);
   });
   test("Nichts vor dem @", function () {
      expect(isMailValid("@gmail.de")).toBe(false);
   });
   test("Zwei @", function () {
      expect(isMailValid("marcel@@gmail.de")).toBe(false);
   });
   test("Punkt am Anfang der Domain", function () {
      expect(isMailValid("marcel@.de")).toBe(false);
   });
   test("Punkt am Ende der Domain", function () {
      expect(isMailValid("marcel@gmail.")).toBe(false);
   });
});

describe("Telefon", function () {
   test("Kürzeste gültige Nummer (6 Ziffern)", function () {
      expect(isPhoneValid("123456")).toBe(true);
   });
   test("Längste gültige Nummer (15 Ziffern)", function () {
      expect(isPhoneValid("123456789012345")).toBe(true);
   });
   test("Zu kurz (5 Ziffern)", function () {
      expect(isPhoneValid("12345")).toBe(false);
   });
   test("Zu lang (16 Ziffern)", function () {
      expect(isPhoneValid("1234567890123456")).toBe(false);
   });
   test("Leer", function () {
      expect(isPhoneValid("")).toBe(false);
   });
});
