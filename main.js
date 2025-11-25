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
    nav3.addEventListener("click", phase3);
    /*nav4.addEventListener("click", phase4);
    nav5.addEventListener("click", phase5);
    nav6.addEventListener("click", phase6);
    nav7.addEventListener("click", phase7);
    nav8.addEventListener("click", phase8);
    nav9.addEventListener("click", phase9);*/
    //phase1();
    //#####TESTING ONLY##### replacing default phase1() with whichever phase is being worked on
    phase3();
});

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
    stemBox.textContent = /*stemBox.textContent + */stemV[i];
}

function specModifyer(i){
    let specBox = document.getElementById("builderBox4");
    //let stems = document.getElementsByName("stem");
    //stemBox.textContent = stems[i].value;
    //let root = document.getElementById("builderBox3").value;
    let specV = ["a", "ä", "e", "i"]
    specBox.textContent = /*stemBox.textContent + */specV[i];
}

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
    next_step.addEventListener('click', phase2);
    //#####TODO##### Insert at the end a check that if the entire slot 6 is taken, it gets "l"
}

function configModifyer(config){
    let configBox = document.getElementById("bb6.1");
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
        <p></p>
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
        <button id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    /*let configBox = document.getElementById("builderBox6");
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
    next_step.addEventListener('click', phase2);*/
    //#####TODO##### Insert at the end a check that if the entire slot 6 is taken, it gets "l"
}