import { describe, it, test, expect } from "vitest"
import { useOutletContext } from "react-router-dom"

const TestComponent = () => {
   const {
      isArcade,
      isAdvanced,
      isPro,

      isOnline,
      isStorage,
      isCustom,

      isYearly,
   } = useOutletContext()

   return null
}

const a = 9
const b = 12
const c = 15

const x = 1
const y = 2
const z = 2


describe("isArcade !isYearly", () => {
   it("should be equal to 9", () => {
      expect(a).toEqual(9)
   })
})

describe("isAdvanced !isYearly", () => {
   it("should be equal to 12", () => {
      expect(b).toEqual(12)
   })
})

describe("isPro !isYearly", () => {
   it("should be equal to 15", () => {
      expect(c).toEqual(15)
   })
})

describe("isArcade !isYearly", () => {
   it("should be equal to 9", () => {
      expect(a + x).toEqual(10)
   })
})

describe("isAdvanced !isYearly", () => {
   it("should be equal to 12", () => {
      expect(b).toEqual(12)
   })
})

describe("isPro !isYearly", () => {
   it("should be equal to 15", () => {
      expect(c).toEqual(15)
   })
})

