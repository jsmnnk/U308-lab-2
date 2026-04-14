import { meters2yards } from '../meters2yards.js'

describe("it converts meters to yards", function(){
    it("handles 0 meters", function(){
        expect(meters2yards(0)).toBe(0);
    })
    it("handles 1 meter", function(){
        expect(meters2yards(1)).toBe(1.09361);
    })
    it("handles 10 meters", function(){
        expect(meters2yards(10)).toBe(10.9361);
    })
})