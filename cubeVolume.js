//input
export function cubeVolume(edge){

    //processing
    let volume = edge * edge * edge;
    return volume;
}

//output
if(import.meta.main){
    console.log(cubeVolume(3));
}