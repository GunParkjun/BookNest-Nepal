// BookNest Nepal

console.log("Website Started...");

//==============================
// LOADER
//==============================

window.addEventListener("load",()=>{

    setTimeout(()=>{

        document.getElementById("loader").style.opacity="0";

        document.getElementById("loader").style.visibility="hidden";

        document.body.style.overflow="auto";

    },3000);

});

