//input
export function temp2clothing(temp){
    let suggestion = " ";

    //processing
    if (temp < 0){
        suggestion = "Heavy winter coat";
    }
    else if (temp < 10){
        suggestion = "Jacket";
    }
    else if (temp < 20){
        suggestion = "Hoodie";
    }
    else if (temp <30){
        suggestion = "T-shirt";
    }
    else{
        suggestion = "Shorts and tank top";
    }
    return suggestion;
}

//output
if(import.meta.main){
    console.log(temp2clothing(15));
}