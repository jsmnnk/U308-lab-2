import { temp2clothing } from '../temp2clothing.js'

describe("it gives clothing suggestions based on temperature", function(){
    it("handles freezing weather", function(){
        expect(temp2clothing(-5)).toBe("Heavy winter coat");
    })
    it("handles cold weather", function(){
        expect(temp2clothing(5)).toBe("Jacket");
    })
    it("handles mild weather", function(){
        expect(temp2clothing(15)).toBe("Hoodie");
    })
    it("handles warm weather", function(){
        expect(temp2clothing(25)).toBe("T-shirt");
    })
    it("handles hot weather", function(){
        expect(temp2clothing(35)).toBe("Shorts and tank top");
    })
})