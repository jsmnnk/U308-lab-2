//input
export function meters2yards(meters){
    
    //processing
    let yards = meters * 1.09361;
    return yards;
}

//output
if(import.meta.main){
    console.log(`10 meters is ${meters2yards(10)} yards`);
}