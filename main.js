document.addEventListener('DOMContentLoaded', function(){
    let nav1 = document.getElementById("nav1");
    let nav2 = document.getElementById("nav2");
    let nav3 = document.getElementById("nav3");
    let nav4 = document.getElementById("nav4");
    let nav5 = document.getElementById("nav5");
    let nav6 = document.getElementById("nav6");
    let nav7 = document.getElementById("nav7");
    let nav8 = document.getElementById("nav8");
    let nav9 = document.getElementById("nav9");
    nav1.addEventListener("click", phase1);
    nav2.addEventListener("click", phase2);
    /*nav3.addEventListener("click", phase3);
    nav4.addEventListener("click", phase4);
    nav5.addEventListener("click", phase5);
    nav6.addEventListener("click", phase6);
    nav7.addEventListener("click", phase7);
    nav8.addEventListener("click", phase8);
    nav9.addEventListener("click", phase9);*/
    phase1();
});

function phase1() {
    //Phase 1: The root and stem
    let guide = document.getElementById("guideText");
    guide.innerHTML = `To start, you need a root from the <a href="https://ithkuil.net/newithkuil_lexicon.pdf">Lexicon</a>. This will encompass the main noun or verb that is your subject.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form id="rootForm"><input type="text" id="root" placeholder="root"><br><p>Next, pick your stem. There will be three shown, or you could pick "stem zero" to refer to the overall concept of your root.</p><table><tr><th><label for="stem0">Stem 0</label></th><th><label for="stem1">Stem 1</label></th><th><label for="stem2">Stem 2</label></th><th><label for="stem3">Stem 3</label></th></tr><tr><td><input type="radio" name="stem" id="stem0" value="stem0"></td><td><input type="radio" name="stem" id="stem1" value="stem1"></td><td><input type="radio" name="stem" id="stem2" value="stem2"></td><td><input type="radio" name="stem" id="stem3" value="stem3"></td></tr></table><p>Finally, pick your specification. This refers to </p><button id=nextStep>Next</button></form>`;
    let rootBox = document.getElementById("builderBox3");
    let root = document.getElementById("root");
    root.addEventListener('input', function(){
        rootBox.textContent = root.value;
    });
    let stems = document.getElementsByName("stem");
    
    for (let i = 0; i < 4; i++) {
        stems[i].addEventListener('click', function(){
            stemModifyer(i);
        });
    }
    
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase2);
}

function stemModifyer(i){
    let stemBox = document.getElementById("builderBox2");
    //let stems = document.getElementsByName("stem");
    //stemBox.textContent = stems[i].value;
    //let root = document.getElementById("builderBox3").value;
    let stemV = ["o", "a", "e", "u"]
    stemBox.textContent = stemV[i];
}

function phase2() {

}
