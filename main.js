document.addEventListener('DOMContentLoaded', function(){
    /*let nav1 = document.getElementById("nav1");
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
    nav3.addEventListener("click", phase3);
    nav4.addEventListener("click", phase4);
    nav5.addEventListener("click", phase5);
    nav6.addEventListener("click", phase6);
    nav7.addEventListener("click", phase7);
    nav8.addEventListener("click", phase8);
    nav9.addEventListener("click", phase9);*/
    //phase1();
    //#####TESTING ONLY##### replacing default phase1() with whichever phase is being worked on
    phase1();
});

//Still needs to be dealth with: 1.2, 2.2, 3.6.1

//Phase 1: The root and stem, also specification
function phase1() {
    
    let guide = document.getElementById("guideText");
    guide.innerHTML = `To start, you need a root from the <a href="https://ithkuil.net/newithkuil_lexicon.pdf">Lexicon</a>. This will encompass the main noun or verb that is your subject.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form id="rootForm">
        <input type="text" id="root" placeholder="root">
        <br>
        <p>Next, pick your stem. There will be three shown, or you could pick "stem zero" to refer to the overall concept of your root.</p>
        <table>
            <tr>
                <td><input type="radio" name="stem" id="stem0" value="stem0"></td>
                <th><label for="stem0">Stem 0</label></th>
                <td>TODO: See if you can summarize each of the stems</td>
            </tr>
            <tr>
                <td><input type="radio" name="stem" id="stem1" value="stem1"></td>
                <th><label for="stem1">Stem 1</label></th>
                <td></td>
            </tr>
            <tr>
                <td><input type="radio" name="stem" id="stem2" value="stem2"></td>
                <th><label for="stem2">Stem 2</label></th>
                <td></td>
            </tr>
            <tr>
                <td><input type="radio" name="stem" id="stem3" value="stem3"></td>
                <th><label for="stem3">Stem 3</label></th>
                <td></td>
            </tr>
            
        </table>
        <p>Finally, pick your specification. This refers to </p>
        <table>
            <tr>
                <td><input type="radio" name="spec" id="spec0" value="spec0"></td>
                <th><label for="spec0">Basic</label></th>
                <td>Instance(s) or occurence(s) of this existing</td>
            </tr>
            <tr>
                <td><input type="radio" name="spec" id="spec1" value="spec1"></td>
                <th><label for="spec1">Contential</label></th>
                <td>The content or concept of this</td>
            </tr>
            <tr>
                <td><input type="radio" name="spec" id="spec2" value="spec2"></td>
                <th><label for="spec2">Constitutive</label></th>
                <td>The form or realization of this</td>
            </tr>
            <tr>
                <td><input type="radio" name="spec" id="spec3" value="spec3"></td>
                <th><label for="spec3">Objective</label></th>
                <td>The means of an occurence, the subject of an occurence, the result of an occurence, or the prty involved in an occurence</td>
            </tr>
        </table>
        <button id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        
        </form>`;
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
    
    let specs = document.getElementsByName("spec");

    for (let i = 0; i < 4; i++) {
        specs[i].addEventListener('click', function() {
            specModifyer(i);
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

function specModifyer(i){
    let specBox = document.getElementById("builderBox4");
    //let stems = document.getElementsByName("stem");
    //stemBox.textContent = stems[i].value;
    //let root = document.getElementById("builderBox3").value;
    let specV = ["a", "ä", "e", "i"]
    specBox.textContent = /*stemBox.textContent + */specV[i];
}

//The following, until phase _, are all page 3
//Phase 2: Configuration, made up of plexity, separability, and similarity 
function phase2() {
    let guide = document.getElementById("guideText");
    guide.textContent = `Now, we deal with Configuration. This refers to whether the internal structure of the subject item or concept is considered whole or multiparted, and in the case of a multipart, what the relation of the internal parts are to each other.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <p>First, select your plexity. This refers to whether the internal structure of the subject is considered as whole, two-halved, or multi-parted.</p>
        <table>
            <tr>
                <td><input type="radio" name="plex" id="plex0" value="plex0"></td>
                <th><label for="plex0">Uniplex</label></th>
                <td>Internally unified</td>
            </tr>
            <tr>
                <td><input type="radio" name="plex" id="plex1" value="plex1"></td>
                <th><label for="plex1">Duplex</label></th>
                <td>Binary or two-halved in nature</td>
            </tr>
            <tr>
                <td><input type="radio" name="plex" id="plex2" value="plex2"></td>
                <th><label for="plex2">Multiplex</label></th>
                <td>Multi-parted</td>
            </tr>
        </table>
        <p>Next, is the separability of the internal structure. This refers to whether the different parts of the internal structure of the subject are considered to be individually separate, connected to each other, or fused together. This does not apply to Uniplex, and may be skipped with Duplex.</p>
        <table>
            <tr>
                <td><input type="radio" name="separability" id="separability0" value="separability0"></td>
                <th><label for="separability0">Separate</label></th>
                <td>Internal parts are mutually separate</td>
            </tr>
            <tr>
                <td><input type="radio" name="separability" id="separability1" value="separability1"></td>
                <th><label for="separability1">Connected</label></th>
                <td>Internal parts are connected together</td>
            </tr>
            <tr>
                <td><input type="radio" name="separability" id="separability2" value="separability2"></td>
                <th><label for="separability2">Fused</label></th>
                <td>Internal parts are fused together</td>
            </tr>
        </table>
        <p>Lastly in Configuration is the similarity. This refers to how similar the internal parts of the subject are to each other. This does not apply to Uniplex, and may be skipped with Duplex. If either separability or similarity are skipped with Duplex, the other must be skipped as well.</p>
        <table>
            <tr>
                <td><input type="radio" name="similarity" id="similarity0" value="similarity0"></td>
                <th><label for="similarity0">Similar</label></th>
                <td>Internal parts are physically similar</td>
            </tr>
            <tr>
                <td><input type="radio" name="similarity" id="similarity1" value="similarity1"></td>
                <th><label for="similarity1">Dissimilar</label></th>
                <td>Internal parts are physically dissimilar</td>
            </tr>
            <tr>
                <td><input type="radio" name="similarity" id="similarity2" value="similarity2"></td>
                <th><label for="similarity2">Fuzzy</label></th>
                <td>Similarity of internal parts is subjective, unascertainable, irrelevant, or not easily definable</td>
            </tr>
        </table>
        <button id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let plex = document.getElementsByName("plex");
    let separability = document.getElementsByName("separability");
    let similarity = document.getElementsByName("similarity");
    let config = [0, 0, 0];//0 = not dealt with, 1 - 3 = the options
    plex[0].addEventListener('click', function() {
        for (let i = 0; i < 3; i++) {
            separability[i].setAttribute("disabled", true);
        }
    });
    for (let i = 0; i < 3; i++) {
        plex[i].addEventListener('click', function() {
            config[0] = i + 1;
            configModifyer(config);
        });
        separability[i].addEventListener('click', function() {
            config[1] = i + 1;
            configModifyer(config);
        });
        similarity[i].addEventListener('click', function() {
            config[2] = i + 1;
            configModifyer(config);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase3);
}

function configModifyer(config){
    let configBox = document.getElementById("bb6.2");
    let separability = document.getElementsByName("separability");
    let similarity = document.getElementsByName("similarity");
    let configInsert = [
        [//duplex
            ["c", "ţs", "č"],//separate: similar, dissimilar, fuzzy
            ["ks", "fs", "kš"],//connected
            ["ps", "š", "pš"]//fused
        ],
        [//multiplex
            ["t", "ţ", "z"],
            ["k", "f", "ž"],
            ["p", "ç", "ẓ"]
        ]
    ];
    if (config[0] == 0) {
        return;
    }
    if (config[0] == 1) {
        for (let i = 0; i < 3; i++) {
            separability[i].checked = false;
            similarity[i].checked = false;
            separability[i].setAttribute("disabled", true);
            similarity[i].setAttribute("disabled", true);
            
        }
        return;
    }
    for (let i = 0; i < 3; i++) {
            separability[i].removeAttribute("disabled");
            similarity[i].removeAttribute("disabled");
        }
    if (config[0] == 2 && config[1] == 0 && config[2] == 0) {
        configBox.textContent = "s";
        return;
    }
    if (config[1] == 0 || config[2] == 0) {
        return;
    }
    configBox.textContent = configInsert[config[0] - 2][config[1] - 1][config[2] - 1]
}

//Phase 3: Affiliation
function phase3() {
    let guide = document.getElementById("guideText");
    guide.textContent = `The affiliation of your word will refer to the purposes of the individual internal parts of the subject.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" name="affil" id="affil0" value="affil0"></td>
                <th><label for="affil0">Consolidative</label></th>
                <td>The internal parts are naturally occuring, and their individual functions are irrelevant or shared</td>
            </tr>
            <tr>
                <td><input type="radio" name="affil" id="affil1" value="affil1"></td>
                <th><label for="affil1">Associative</label></th>
                <td>The internal parts share a common function and goal</td>
            </tr>
            <tr>
                <td><input type="radio" name="affil" id="affil2" value="affil2"></td>
                <th><label for="affil2">Coalescent</label></th>
                <td>The internal parts have different functions, each of which serves a common goal</td>
            </tr>
            <tr>
                <td><input type="radio" name="affil" id="affil3" value="affil3"></td>
                <th><label for="affil3">Variative</label></th>
                <td>The internal parts have different functions, with different goals</td>
            </tr>
        </table>
        <button id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let affil = document.getElementsByName("affil");
    for (let i = 0; i < 4; i++) {
        affil[i].addEventListener('click', function() {
            affilModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase4);
}

function affilModifyer(i){
    let affilBox = document.getElementById("bb6.1");
    let affilV = ["", "l", "r", "ř"];
    affilBox.textContent = affilV[i];
}

//Phase 4: Perspective
function phase4() {
    let guide = document.getElementById("guideText");
    guide.textContent = `The perspective refers to how many instances of the subject are being discussed.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" name="perspective" id="perspective0" value="perspective0"></td>
                <th><label for="perspective0">Monadic</label></th>
                <td>There is only one instance of the subject</td>
            </tr>
            <tr>
                <td><input type="radio" name="perspective" id="perspective1" value="perspective1"></td>
                <th><label for="perspective1">Agglomerative</label></th>
                <td>There are some positive amount of instance(s) of the subject</td>
            </tr>
            <tr>
                <td><input type="radio" name="perspective" id="perspective2" value="perspective2"></td>
                <th><label for="perspective2">Nomic</label></th>
                <td>A general statement concerning all instances of the subject</td>
            </tr>
            <tr>
                <td><input type="radio" name="perspective" id="perspective3" value="perspective3"></td>
                <th><label for="perspective3">Abstract</label></th>
                <td>A general statement about the subject as a concept</td>
            </tr>
        </table>
        <p>Next to be considered is the Essence. This refers to whether the subject is a definite reality, or a hypothetical representation of a possible instance of the concept.</p>
        <table>
            <tr>
                <td><input type="radio" name="essence" id="essence0" value="essence0"></td>
                <th><label for="essence0">Normal</label></th>
                <td>The subject is real</td>
            </tr>
            <tr>
                <td><input type="radio" name="essence" id="essence1" value="essence1"></td>
                <th><label for="essence1">Representative</label></th>
                <td>The subject is a hypothetical consideration of a possible occurence</td>
            </tr>
        </table>
        <button id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let perspective = document.getElementsByName("perspective");
    let essence = document.getElementsByName("essence");
    let perspectiveArray = [0, 0];
    for (let i = 0; i < 4; i++) {
        perspective[i].addEventListener('click', function() {
            perspectiveArray[0] = i + 1;
            perspectiveModifyer(perspectiveArray);
        });
    }
    for (let i = 0; i < 2; i++) {
        essence[i].addEventListener('click', function() {
            perspectiveArray[1] = i + 1;
            perspectiveModifyer(perspectiveArray);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase5);
}

function perspectiveModifyer(perspectiveArray){
    let perspectiveBox = document.getElementById("bb6.4");
    let persMatrix = [
        ["", "r", "w", "y"],
        ["l", "ř", "m", "n"]
    ];
    if (perspectiveArray[0] == 0 || perspectiveArray[1] == 0) {
        return;
    }
    perspectiveBox.textContent = persMatrix[perspectiveArray[1] - 1][perspectiveArray[0] - 1];
}

//Phase 5: Extension
function phase5() {
    let guide = document.getElementById("guideText");
    guide.textContent = `The Extension defines what part of the subject is focus.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" name="ext" id="ext0" value="ext0"></td>
                <th><label for="ext0">Deliminative</label></th>
                <td>The subject is being considered in its entirety, as a fully defined concept</td>
            </tr>
            <tr>
                <td><input type="radio" name="ext" id="ext1" value="ext1"></td>
                <th><label for="ext1">Proximal</label></th>
                <td>Only an unspecified portion of the subject is being considered</td>
            </tr>
            <tr>
                <td><input type="radio" name="ext" id="ext2" value="ext2"></td>
                <th><label for="ext2">Inceptive</label></th>
                <td>The beginning of the concept is being considered, as a definite beginning</td>
            </tr>
            <tr>
                <td><input type="radio" name="ext" id="ext3" value="ext3"></td>
                <th><label for="ext3">Attenuative</label></th>
                <td>The end of the concept is being considered, as a definite end</td>
            </tr>
            <tr>
                <td><input type="radio" name="ext" id="ext4" value="ext4"></td>
                <th><label for="ext4">Graduative</label></th>
                <td>The beginning of the concept is being considered, as a gradual beginning</td>
            </tr>
            <tr>
                <td><input type="radio" name="ext" id="ext5" value="ext5"></td>
                <th><label for="ext5">Depletive</label></th>
                <td>The end of the concept is being concerned, as a gradual end</td>
            </tr>            
        </table>
        <button id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let ext = document.getElementsByName("ext");
    for (let i = 0; i < 6; i++) {
        ext[i].addEventListener('click', function() {
            extModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function () {
        box6Cleanup();
        phase6();
    });
}

function extModifyer(i){
    let extBox = document.getElementById("bb6.3");
    let extV = ["", "t", "k", "p", "g", "b"];
    let extV2 = ["", "d", "g", "b", "gz", "bz"];
    let configBox = document.getElementById("bb6.2");
    if (configBox.textContent == "") {
        extBox.textContent = extV2[i];
        return;
    }
    let perspectiveBox = document.getElementById("bb6.4");
    if (perspectiveBox.textContent == "m" && (extV[i] == "t" || extV[i] == "k" || extV[i] == "p")) {
        perspectiveBox.textContent = "h";
    }
    if (perspectiveBox.textContent == "n" && (extV[i] == "t" || extV[i] == "k" || extV[i] == "p")) {
        perspectiveBox.textContent = "ç";
    }
    extBox.textContent = extV[i];
}

function box6Cleanup() {
    let configBox = document.getElementById("bb6.2");
    let affilBox = document.getElementById("bb6.1");
    let persBox = document.getElementById("bb6.4");
    let extBox = document.getElementById("bb6.3");
    if (configBox.textContent == "" && affilBox.textContent == "" && persBox.textContent == "" && extBox.textContent == "") {
        persBox.textContent = "l";
        return;
    }
    if (configBox.textContent == "" && persBox.textContent == "" && extBox.textContent == "") {
        if (affilBox.textContent == "l") {
            affilBox.textContent = "nļ";
        }
        else if (affilBox.textContent == "r") {
            affilBox.textContent = "rļ";
        }
        else if (affilBox.textContent == "ř") {
            affilBox.textContent = "ň";
        }
        return;
    }
    if (configBox.textContent == "" && affilBox.textContent == "" && extBox.textContent == "") {
        if (affilBox.textContent == "l") {
            affilBox.textContent = "tļ";
        }
        else if (affilBox.textContent == "w") {
            affilBox.textContent = "v";
        }
        else if (affilBox.textContent == "y") {
            affilBox.textContent = "j";
        }
        return;
    }
}

//Phase 6: Version
function phase6() {
    let guide = document.getElementById("guideText");
    guide.textContent = `The Version refers to whether the subject is goal-oriented or not.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" name="vers" id="vers0" value="vers0"></td>
                <th><label for="vers0">Processual</label></th>
                <td>The subject is an end to itself</td>
            </tr>
            <tr>
                <td><input type="radio" name="vers" id="vers1" value="vers1"></td>
                <th><label for="vers1">Completive</label></th>
                <td>The subject is intended to achieve a result</td>
            </tr>
        </table>
        <button id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let vers = document.getElementsByName("vers");
    for (let i = 0; i < 2; i++) {
        vers[i].addEventListener('click', function() {
            versModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function () {
        box6Cleanup();
        phase6();
    });
}

function versModifyer(i){
    let versBox = document.getElementById("builderBox2");
    if (i == 1) {
        switch (versBox) {
            case "o":
                versBox.textContent = "ö";
                break;
            case "a":
                versBox.textContent = "ä";
                break;
            case "e":
                versBox.textContent = "i";
                break;
            case "u":
                versBox.textContent = "ü";
                break;
        }
        return;
    }
    if (i == 0) {
        switch (versBox) {
            case "ö":
                versBox.textContent = "o";
                break;
            case "ä":
                versBox.textContent = "a";
                break;
            case "i":
                versBox.textContent = "e";
                break;
            case "ü":
                versBox.textContent = "u";
                break;
        }
    }
}