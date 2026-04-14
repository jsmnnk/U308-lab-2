import { cubeVolume } from '../cubeVolume.js'

describe("it calculates volume of a cube", function(){
    it("handles edge length 1", function(){
        expect(cubeVolume(1)).toBe(1);
    })
    it("handles edge length 3", function(){
        expect(cubeVolume(3)).toBe(27);
    })
    it("handles decimals", function(){
        expect(cubeVolume(2.5)).toBe(15.625);
    })
    it("handles zero", function(){
        expect(cubeVolume(0)).toBe(0);
    })
})