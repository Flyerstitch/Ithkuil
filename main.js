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
    phase1();
});

//Still needs to be dealth with: 1.2, 2.2, 3.6.1, 3.10, 4.2.11-4.2.12, cases change where box8 has y or w, 4.7.7, 4.9.7, 4.11, 5.1.4, 5.2.7, 5.5.3, what happens with the first valence, alternative forms of effect and third column aspect, when does mood become y instead of w, 5.7.2, 5.8, format, why the first validation's vowel is placed in parentheses, 6.2-end, 7.6-7, 8, 9, 10, 11

//Phase 1: The root and stem, also specification
function phase1() {
    
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
                        <div class="accordion-item">
                        <p>To start, you need a root from the <a target="_blank" href="https://ithkuil.net/newithkuil_lexicon.pdf">Lexicon</a>.</p>    
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#rootintro" aria-expanded="false" aria-controls="rootintro">
                            <p>This will encompass the main noun or verb that is your subject.</p>
                            </button>
                            <div id="rootintro" class="accordion-collapse collapse">
                            The root forms the semantic basis from which actual noun/verb stems are derived. The root consists of a consonantal form, Cr, which occupies Slot III in the above morphological formula.  It is comprised of one to five consonants (e.g., -k-, -st-, -ntr-, -pstw-, -rmzgl-). The  phonotactic constraints (see Sec. 1.5) of the language allow for over 33,000 possible roots.
                            <br>
                            The root is the basic semantic unit.  For example, the root -DN- is is a root whose semantic referent is ‘NAME/DESIGNATION/LABEL’. Functional word-stems (or simply stems) are generated from the root via instantiation of the VV- vocalic affix in Slot II, as described in Sec. 2.4.3 below.  However, before we can discuss Stems, it is necessary to first understand the notion of the “formative”, so that readers will understand why all stems in the language function equally as both nouns and verbs, and have both nominal and verbal meanings.
                            </div>
                        </div>
                    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form id="rootForm">
        <input type="text" class="form-control" id="root" placeholder="root">
        <br><br>
        <div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#stemintro" aria-expanded="false" aria-controls="stemintro">
                <p>Next, pick your stem. There will be three shown, or you could pick "stem zero" to refer to the overall concept of your root.</p>
                </button>
                <div id="stemintro" class="accordion-collapse collapse">
                    Each root has three stems, shown by the vowel-form VR in Slot II of the morphological formula in Sec. 2.3 above.  It is at the level of stem that roots become actual words with instantiated meaning.  For example, the first stem of our root -DN- would be -adn-, meaning “(to be) a name [plus the entity named]; [for something/someone] to be named/called something”.  The second stem of this root would be -edn-, meaning “(to be) a designation or reference [plus the entity so designated]; [for an entity] to (be) refer(ed) to as”, and the third stem of the root would be -udn-, meaning “(to be) a label [plus the entity so labeled]; [for an entity] to (be) label(ed) as”.
                    <br>
                    In addition to these three stems shown by the Slot II vowel-forms -a-, -e-, and -u-, there is a fourth form shown by the Slot II vowel-form -o-, known as “Stem Zero”.  This stem-form is specialized and refers to the “stemless” overall conceptual meaning of the raw root, irrespective of a particular stem, the particular meaning being pragmatically determined based on the root itself.  So, for root -DN-, the Stem Zero form -odn- would essentially be an amalgamation of the three stem meanings, thus “(to be) what something is (to be) called/referred to as or labelled [plus the entity called/labeled/referred to as such]”.  This allows for a speaker to use stems to create a deliberate semantic ambiguity when they do not wish to make a distinction between, say, an adult human and a human child.
                </div>
            </div>
        </div>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="stem" id="stem0" value="stem0"></td>
                <th><label class="form-check-label" for="stem0">Stem 0</label></th>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="stem" id="stem1" value="stem1"></td>
                <th><label class="form-check-label" for="stem1">Stem 1</label></th>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="stem" id="stem2" value="stem2"></td>
                <th><label class="form-check-label" for="stem2">Stem 2</label></th>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="stem" id="stem3" value="stem3"></td>
                <th><label class="form-check-label" for="stem3">Stem 3</label></th>
            </tr>
        </table>
        <br>
        <div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#specintro" aria-expanded="false" aria-controls="specintro">
                <p>Finally, pick your specification. This refers to how the meaning of the stem should be interpreted in relation to the rest of the statement.</p>
                </button>
                <div id="specintro" class="accordion-collapse collapse">
                    To further distinguish the basic semantic idea of a word, there is an additional morphological category termed Specification.  Each of the three stems, as well as the fourth “Stem Zero” form, has four Specifications.  These Specifications serve to indicate how the stem is to be interpreted semantically within the context of the rest of the sentence.  This is best explained by describing the purpose of each Specification individually below, along with examples.  The four Specifications are basic, contential, constitutive, and objective.
                </div>
            </div>
        </div>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="spec" id="spec0" value="spec0"></td>
                <th><label class="form-check-label" for="spec0">Basic</label></th>
                <td>
                    <div class="accordion accordion-flush">
                        <div class="accordion-item">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aspec0" aria-expanded="false" aria-controls="aspec0">
                            Instance(s) or occurence(s) of this existing
                            </button>
                            <div id="aspec0" class="accordion-collapse collapse">
                                <b>BSC - </b>A holistic instantiation of a stem, prior to the application of one of the other three Specifications, essentially encompassing the meanings of the CTE and CSV specifications below.  For roots representing naturally “activized”, “time-unstable”, dynamic, or psychologically verb-like notions, the BASIC nominal formative would mean “an instance/occurrence of X”, while the BASIC verbal formative would mean “(an instance/occurrence of) X(-ing) happens”.  For stems representing naturally “reified”, “time-stable”, stative, or psychologically noun-like notions, the BASIC nominal formative would mean “an X (being present)” or for “non-count” entities, “an (unspecified/certain) amount/volume of X”, whereas the BASIC verbal formative would carry a STATIVE interpretation meaning “(an) X be present” / “[there] be (an) X”; the expansion of this meaning verbally would be accomplished using other Specifications.
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="spec" id="spec1" value="spec1"></td>
                <th><label class="form-check-label" for="spec1">Contential</label></th>
                <td>
                    <div class="accordion accordion-flush">
                        <div class="accordion-item">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aspec1" aria-expanded="false" aria-controls="aspec1">
                            The content or concept of this
                            </button>
                            <div id="aspec1" class="accordion-collapse collapse">
                                <b>CTE - </b>This specification complements the CSV specification below.  The physical or non-physical “content” or essence or purposeful function or idealized/abstract/platonic form thereof, as opposed to its mere physical form/shape, e.g., the content of a piece of art [what it represents or is an image/statue of]; the water within a river [regardless of its channel or course]; the communicative content of a message [regardless of the means/medium by which it is conveyed];  something (made of/in) iron [its form/shape as opposed to merely being an example of the substance]; a room as a functional/habitable space, established by its socially communicated purpose or discernible by its design, furnishings, decor, etc.
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="spec" id="spec2" value="spec2"></td>
                <th><label class="form-check-label" for="spec2">Constitutive</label></th>
                <td>
                <div class="accordion accordion-flush">
                        <div class="accordion-item">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aspec2" aria-expanded="false" aria-controls="aspec2">
                            The form or realization of this
                            </button>
                            <div id="aspec2" class="accordion-collapse collapse">
                                <b>CSV - </b>This Specification indicates the form (physical or non-physical) in which an entity/state/act actually expresses itself, is shaped, or is realized, as opposed to its functional/purposeful content, i.e., "what constitutes X", e.g., a work of art [as constituted by it being a painted canvas, sculpted marble, etc., irrespective of what the image is or what/who the statue is of];  the course of a river; the form/medium (written, spoken, recorded, etc.) of a message [irrespective of what it communicates], something iron (focus on it being of a particular material/substance regardless of its form/shape), a room as a contained volume of space established by conjoined walls and ceiling [regardless of its purpose, dimensions, layout, design, furnishings, or decor].
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="spec" id="spec3" value="spec3"></td>
                <th><label class="form-check-label" for="spec3">Objective</label></th>
                <td>
                    <div class="accordion accordion-flush">
                        <div class="accordion-item">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aspec3" aria-expanded="false" aria-controls="aspec3">
                            The means of an occurence, the subject of an occurence, the result of an occurence, or the party involved in an occurence
                            </button>
                            <div id="aspec3" class="accordion-collapse collapse">
                                <b>OBJ - </b>This Specification indicates whichever of the following is most salient to the semantics of the particular stem:  (1) the tangible tool/instrument/means by which a state act/state/event occurs, or if inapplicable, then  (2) the third-party object/entity associated with the interaction between two parties (e.g., the object being given in a dative interaction), or if inapplicable then  (3) the resulting tangible object/product/situation, or if inapplicable, then  (4) the semantic patient or experiencer of the state/act/event.  E.g., the musical instrument being played during a live musical performance, the book containing a story being read, an object being given to someone, what an artist creates (i.e., a work of art), the entity/person/institution that forms the object/source of one’s belief, the resulting measurement from an act of measuring.
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    //box1 gets default h
    let box1 = document.getElementById("builderBox1");
    box1.textContent = "h";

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

//The following, until phase 8, are all page 3
//Phase 2: Configuration, made up of plexity, separability, and similarity 
function phase2() {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#configintro" aria-expanded="false" aria-controls="configintro">
            Now, we deal with Configuration. This refers to whether the internal structure of the subject item or concept is considered whole or multiparted, and in the case of a multipart, what the relation of the internal parts are to each other.
            </button>
            <div id="configintro" class="accordion-collapse collapse">
                To understand the concept of set relation and quantification of nouns in New Ithkuil (i.e., what other languages term singular, plural, etc.) one must analyze three separate but related grammatical categories termed Configuration, Affiliation, and Perspective. These concepts are alien to other languages. While they deal with semantic distinctions which are quantitative in nature, these distinctions are usually made at the lexical level (i.e., via word choice) in other languages, not at the morphological level as in New Ithkuil. In this section we will deal first with Configuration, followed by Affiliation in Section 3.2 and Perspective in Section 3.3.
                <br>
                Specifically, Configuration deals with the physical similarity or relationship between members of a noun referent within groups, collections, sets, assortments, arrangements, or contextual gestalts, as delineated by internal composition, separability, compartmentalization, physical similarity or componential structure. This is best explained and illustrated by means of analogies to certain English sets of words.
                <br>
                Consider the English word ‘tree.’ In English, a single tree may stand alone out of context, or it may be part of a group of trees. Such a group of trees may simply be two or more trees considered as a plural category based on mere number alone, e.g., two, three, or twenty trees. However, it is the nature of trees to exist in more contextually relevant groupings than merely numerical ones. For example, the trees may be of like species as in a ‘grove’ of trees. The grouping may be an assortment of different kinds of trees as in a ‘forest’ or occur in patternless disarray such as a ‘jungle.’
                <br>
                As another example, we can examine the English word ‘person.’ While persons may occur in simple numerical groupings such as ‘a (single) person’ or ‘three persons’ it is more common to find persons (i.e., people) referred to by words which indicate various groupings such as ‘group,’ ‘gathering,’ ‘crowd,’ etc. Segmentation and amalgamated componential structure are further configurative principles which distinguish related words in English. The relationships between car versus convoy, hanger versus rack, chess piece versus chess set, sentry versus blockade, piece of paper versus sheaf, girder versus (structural) framework, and coin versus roll of coins all exemplify these principles.
                <br>
                Another type of contextual grouping of nouns occurs in binary sets, particularly in regard to body parts. These binary sets can comprise two identical referents as in a pair of eyes, however they are more often opposed or “mirror-image” (i.e., complementary) sets as in limbs, ears, hands, wings, etc.
                <br>
                The semantic distinctions implied by the above examples as they relate to varying assortments of trees or persons would be accomplished by inflecting the word-stem for ‘tree’ or ‘person’ into one of twenty differnet configurations. Additional semantic distinctions on the basis of purpose or function between individual members of a set could then be made by means of Affiliation (see Section 3.2 below) and by the use of specific affixes. For example, once the words for ‘forest’ or ‘crowd’ were derived from ‘tree’ and ‘person’ via Configuration, the words for ‘orchard,’ ‘copse,’ ‘team’ or ‘mob’ could easily be derived via affiliation and affixes. (Such derivations into new words using affixes are explored in detail in Chapter 7: Affixes.)
                <br>
                The category of Configuration consists of the amalgamation of three separate factors:  Plexity, Separability, and Similarity. 
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#plexityintro" aria-expanded="false" aria-controls="plexityintro">
                <p>First, select your plexity. This refers to whether the internal structure of the subject is considered as whole, two-halved, or multi-parted.</p>
                </button>
                <div id="plexityintro" class="accordion-collapse collapse">
                    Plexity is a three-way distinction as to whether an entity/event/act/state is single or internally unified, is binary or two-halved in nature, or has three or more components/pieces/parts/members.  These three states of Plexity are termed uniplex, duplex, and multiplex (abbreviated as U, D, and M).
                </div>
            </div>
        </div>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="plex" id="plex0" value="plex0"></td>
                <th><label class="form-check-label" for="plex0">Uniplex</label></th>
                <td>Internally unified</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="plex" id="plex1" value="plex1"></td>
                <th><label class="form-check-label" for="plex1">Duplex</label></th>
                <td>Binary or two-halved in nature</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="plex" id="plex2" value="plex2"></td>
                <th><label class="form-check-label" for="plex2">Multiplex</label></th>
                <td>Multi-parted</td>
            </tr>
        </table>
        <div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#separabilityintro" aria-expanded="false" aria-controls="separabilityintro">
                <p>Next, is the separability of the internal structure. This refers to whether the different parts of the internal structure of the subject are considered to be individually separate, connected to each other, or fused together. This does not apply to Uniplex, and may be skipped with Duplex.</p>
                </button>
                <div id="separabilityintro" class="accordion-collapse collapse">
                    Separability is a three-way distinction as to whether a group of entities when considered as a whole have individual members which are physically separate from each other, connected to each other in some way (whether physically or abstractly or metaphorically), or fused together (whether physically or abstractly or metaphorically).  These three states of Separability are termed separate, connected, and fused (abbreviated as S, C, and F as the second letter following the Plexity abbreviation letter).  Note that Separability does not apply to uniplex entities/events/acts/states.
                </div>
            </div>
        </div>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="separability" id="separability0" value="separability0"></td>
                <th><label class="form-check-label" for="separability0">Separate</label></th>
                <td>Internal parts are mutually separate</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="separability" id="separability1" value="separability1"></td>
                <th><label class="form-check-label" for="separability1">Connected</label></th>
                <td>Internal parts are connected together</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="separability" id="separability2" value="separability2"></td>
                <th><label class="form-check-label" for="separability2">Fused</label></th>
                <td>Internal parts are fused together</td>
            </tr>
        </table>
        <div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#similarityintro" aria-expanded="false" aria-controls="similarityintro">
                <p>Lastly in Configuration is the similarity. This refers to how similar the internal parts of the subject are to each other. This does not apply to Uniplex, and may be skipped with Duplex. If either separability or similarity are skipped with Duplex, the other must be skipped as well.</p>
                </button>
                <div id="similarityintro" class="accordion-collapse collapse">
                    Similarity is a three-way distinction as to whether a group of entities considered as a whole have individual members which are physically similar to each other, physically dissimilar to each other, or which together constitute a “fuzzy” category in terms of similarity (where the degree of similarity between individual members is subjective, unascertainable, irrelevant or not easily definable).  These three states of Similarity are termed Similar, Dissimilar, and Fuzzy (abbreviated S, D, and F as the third letter following the Plexity and Separability abbreviation letters).  Note that Similarity does not apply to uniplex entities/events/acts/states.
                </div>
            </div>
        </div>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="similarity" id="similarity0" value="similarity0"></td>
                <th><label class="form-check-label" for="similarity0">Similar</label></th>
                <td>Internal parts are physically similar</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="similarity" id="similarity1" value="similarity1"></td>
                <th><label class="form-check-label" for="similarity1">Dissimilar</label></th>
                <td>Internal parts are physically dissimilar</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="similarity" id="similarity2" value="similarity2"></td>
                <th><label class="form-check-label" for="similarity2">Fuzzy</label></th>
                <td>Similarity of internal parts is subjective, unascertainable, irrelevant, or not easily definable</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#affiliationintro" aria-expanded="false" aria-controls="affiliationintro">
            The Affiliation of your word will refer to the purposes of the individual internal parts of the subject.
            </button>
            <div id="affiliationintro" class="accordion-collapse collapse">
                While the category of Configuration from the preceding section distinguishes the relationships between the individual members of a set in terms of physical similarities, physical connections, and number of component-entities, the category of Affiliation operates to distinguish the member relationships in terms of subjective purpose, function, or benefit. Affiliation operates synergistically in conjunction with Configuration to describe the total contextual relationship between the members of a set. Like Configuration, the meanings of nouns or verbs in the various affiliations often involve lexical changes when translated into English.
                <br>
                Returning to our earlier example of the word tree, we saw how a group of trees of the same species becomes a grove in the MSC configuration. The word grove implies that the trees have grown naturally, with no specific purpose or function in regard to human design or utilization. On the other hand, groves of trees may be planted by design, in which case they become an orchard. We saw how trees occurring as a natural assortment of different kinds is termed a forest. However, such assortments can become wholly chaotic, displaying patternless disarray from the standpoint of subjective human design, thus becoming a jungle. As another example, we saw how the word person becomes group, or gathering, both of which are neutral as to subjective purpose or function. However, applying a sense of purposeful design generates words such as team, while the absence of purpose results in crowd.
                <br>
                There are four affiliations: consolidative, associative, variative, and coalescent.  Like Configuration, Affiliation is also indicated as part of the CA affix-complex in Slot VI of the formative.  An Affiliation affix constitutes the first affix shown in the CA affix-complex in Slot VI, immediately before the Configuration affix. The details of the four affiliations are explained below along with their affixes.
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="affil" id="affil0" value="affil0"></td>
                <th><label class="form-check-label" for="affil0">Consolidative</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaffil0" aria-expanded="false" aria-controls="aaffil0">
                        The internal parts are naturally occuring, and their individual functions are irrelevant or shared
                        </button>
                        <div id="aaffil0" class="accordion-collapse collapse">
                            The consolidative affiliation is shown by a null affix, i.e., it is the absence of an Affiliation affix in slot VI that indicates consolidative affiliation.  This affiliation indicates that the individual members of a configurational set are a naturally occurring set where the function, state, purpose or benefit of individual members is inapplicable, irrelevant, or if applicable, is shared. It differs from the associative affiliation below in that the role of individual set members is not subjectively defined by human design. Examples are tree branches, a grove, a mound of rocks, some people, the clouds.
                            <br>
                            The consolidative is also the affiliation normally applied to nouns in the uniplex configuration when spoken of in a neutral way, since a noun in the uniplex specifies one single entity without reference to a set, therefore the concept of “shared” function would be inapplicable. Examples: a man, a door, a sensation of heat, a leaf. With verbs, the consolidative would imply that the act, state, or event is occurring naturally, or is neutral as to purpose or design.
                            <br><br>
                            ‘a bunch of tools’ ‘a group of planets’ ‘a set/group of similar dogs’ ‘a room’s function’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="affil" id="affil1" value="affil1"></td>
                <th><label class="form-check-label" for="affil1">Associative</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaffil1" aria-expanded="false" aria-controls="aaffil1">
                        The internal parts share a common function and goal
                        </button>
                        <div id="aaffil1" class="accordion-collapse collapse">
                            The associative affiliation is shown by the Slot VI-initial affix -l-, immediately followed by the Configuration affix.  Note that if this affix is the only affix shown in the entire Slot VI CA affix-complex, then it is instead shown by the stand-alone affix -nļ-.   associative affiliation indicates that the individual members of a configurational set share the same subjective function, state, purpose or benefit. Its use can be illustrated by taking the word for “soldier” in multiplex configuration and comparing its English translations when inflected for the consolidative affiliation (= a group of soldiers) versus the associative (= a troop, a platoon). It is this consolidative versus associative distinction, then, that would distinguish otherwise equivalent inflections of the word for tree by translating them respectively as a grove versus an orchard.
                            <br>
                            The associative affiliation can also be used with nouns in the uniplex configuration to signify a sense of unity amongst one’s characteristics, purposes, thoughts, etc. For example, the word person inflected for the uniplex and associative would translate as a single-minded person. Even nouns such as rock, tree or work of art could be inflected this way, subjectively translatable as a well-formed rock, a tree with integrity, a “balanced” work of art.
                            <br>
                            With verbs, the associative signifies that the act, state or event is by design or with specific purpose. The consolidative versus associative distinction could be used, for example, with the verb turn in I turned toward the window to indicate whether it was for no particular reason or due to a desire to look outside.
                            <br><br>
                            ‘a well-designed set of tools’ ‘an alliance of planets’ ‘a pack of similar dogs’ ‘the room’s singular purpose’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="affil" id="affil2" value="affil2"></td>
                <th><label class="form-check-label" for="affil2">Coalescent</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaffil2" aria-expanded="false" aria-controls="aaffil2">
                        The internal parts have different functions, each of which serves a common goal
                        </button>
                        <div id="aaffil2" class="accordion-collapse collapse">
                            The coalescent affiliation is shown by the Slot VI-initial affix -r-, immediately followed by the Configuration affix.  Note that if this affix is the only affix shown in the entire Slot VI CA affix-complex, then it is instead shown by the stand-alone affix -rļ-.   The coalescent affiliation indicates that the members of a configurational set share in a complementary relationship with respect to their individual functions, states, purposes, benefits, etc. This means that, while each member’s function is distinct from those of other members, each serves in furtherance of some greater unified role. For example, the word translating English toolset would be the word for tool in the MDS (multiplex-dissimilar/separate) configuration (due to each tool’s distinct physical appearance) and the coalescent affiliation to indicate that each tool has a distinct but complementary function in furtherance of enabling construction or repair activities. Another example would be the word for finger inflected for the MSC (multiplex-similar-connected) configuration and the coalescent affiliation, translatable as the fingers on one’s hand (note the use of the MSC configuration to imply the physical connection between each finger via the hand). A further example would be using the coalescent with the word for (piece of) food to signify a well-balanced meal.
                            <br>
                            The coalescent naturally appears most often in conjunction with the duplex configuration since binary sets tend to be complementary.  It is used, for example, to signify symmetrical binary sets such as body parts, generally indicating a lefthand/righthand mirror-image distinction, e.g., one’s ears, one’s hands, a pair of wings. Pairs that do not normally distinguish such a complementary distinction (e.g., one’s eyes) can nevertheless be optionally placed in the coalescent affiliation to emphasize bilateral symmetry (e.g., one’s left and right eye functioning together).
                            <br>
                            With verbs, the coalescent signifies that related, synergistic nature of the component acts, states, and events which make up a greater holistic act, state, or event. It imposes a situational structure onto an act, state, or event, where individual circumstances work together in complementary fashion to comprise the total situation. It would be used, for example, to distinguish the sentences He traveled in the Yukon from He ventured in the Yukon, or I came up with a plan versus I fashioned a plan.
                            <br><br>
                            ‘a toolset’ ‘a confederation of planets’ ‘a dog team’ ‘a room whose purposes are interrelated’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="affil" id="affil3" value="affil3"></td>
                <th><label class="form-check-label" for="affil3">Variative</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaffil3" aria-expanded="false" aria-controls="aaffil3">
                        The internal parts have different functions, with different goals
                        </button>
                        <div id="aaffil3" class="accordion-collapse collapse">
                            The variative affiliation is shown by the Slot VI-initial affix -ř-, immediately followed by the Configuration affix.  Note that if this affix is the only affix shown in the entire Slot VI CA affix-complex, then it is instead shown by the stand-alone affix -ň-.   The variative affiliation indicates that the individual members of a configurational set differ as to subjective function, state, purpose or benefit. The differences among members can be to varying degrees (i.e., constituting a fuzzy set in regard to function, purpose, etc.) or at complete odds with one another, although it should be noted that the variative would not be used to signify opposed but complementary differences among set members (see the coalescent affiliation below). It would thus be used to signify a jumble of tools, odds-and-ends, a random gathering, a rag-tag group, a dysfunctional couple, a cacophony of notes, of a mess of books, a collection in disarray. It operates with nouns in the uniplex to render meanings such as a man at odds with himself, an ill-formed rock, a chaotic piece of art, a “lefthand-righthand” situation.
                            <br>
                            With verbs, the variative indicates an act, state, or event that occurs for more than one reason or purpose, and that those reasons or purposes are more or less unrelated. This sense can probably be captured in English only through paraphrase, as in She bought the house for various reasons or My being at the party served several purposes. With non-uniplex configurations, the use of the variative affiliation can describe rather complex phenomena; for example, a sentence using the MSS configuration such as The light is blinking in conjunction with the variative would mean that each blink of the light signals something different than the preceding or following blinks.
                            <br><br>
                            ‘a mish-mash of various tools’ ‘a disorganized group of planets’ ‘a rag-tag group of dogs’ ‘a room with disparate purposes’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.innerHTML = `<div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#perspectiveintro" aria-expanded="false" aria-controls="perspectiveintro">
                        The Perspective refers to how many instances of the subject are being discussed.
                        </button>
                        <div id="perspectiveintro" class="accordion-collapse collapse">
                            Perspective is the closest New Ithkuil equivalent to the Number category of most natural languages (i.e., singular, plural, collective, etc.).  There are four perspectives:  monadic, agglomerative, nomic, and abstract, shown respectively by the Slot VI affixes [null] (with stand-alone alternate of -l),-r-, -w- (with stand-alone alternate of -v), and -y- (with stand-alone alternate of -j).  The Perspective affix comes last in the sequence of affixes contained in the Slot VI CA affix-complex.  The four perspectives are described below:
                        </div>
                    </div>
                </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="perspective" id="perspective0" value="perspective0"></td>
                <th><label class="form-check-label" for="perspective0">Monadic</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#apers0" aria-expanded="false" aria-controls="apers0">
                        There is only one instance of the subject
                        </button>
                        <div id="apers0" class="accordion-collapse collapse">
                            The monadic is unmarked in terms of an affix (i.e., a null affix), unless it is the only affix in the Slot VI CA affix-complex, in which case its affix is -l-. It signifies  a single embodiment of a particular configuration, meaning a contextual entity which, though possibly numerous in membership or multifaceted in structure, or spread out through a duration of time, is nevertheless being contextually viewed and considered as a “monad,” a single, unified whole. This is important, since configurations other than the uniplex technically imply more than one discrete entity/instance being present or taking place. For nouns, this corresponds to what in Western languages would usually be singular number. For verbs, this can be thought of as a single instance/occurrence/manifestation of an act, event, or state.
                            <br>
                            Thus, using the word tree for example, while there might be many trees present in terms of number, the monadic means they form only one embodiment of whatever particular Configuration category is manifested. Using the MDC configuration as an example, the monadic would mean there is only one MDC set of trees, i.e., one forest.
                            <br>
                            Singulative Equivalent:  In natural languages, nouns differ between those that can be counted and pluralized (e.g., one apple, four boys, several nations), and those which cannot be counted or pluralized (e.g., water, sand, plastic, air, laughter). All nouns are countable in New Ithkuil in that all nouns can exist as contextual monads.   As a result, monadic nouns in New Ithkuil which refer to what are non-count nouns in other languages (or “collective” nouns such as ‘leaves’ or ‘hair’) must be translated into what linguists call the “singulative” mode, referring to the smallest salient single manifestation of the entity in question, e.g., ‘a drop of water’, ‘a speck of dust’, ‘a single hair’, ‘a single leaf’, ‘a puff/whiff of air’, ‘a single step/stride (of a walk/stroll)’, etc.,  whereas the more usual ways in which English and other languages express manifestations of non-count nouns as vague amounts are expressed in New ithkuil by the agglomerative perspective in Sec. 3.3.2 below, e.g., ‘some water’, ‘some dust’, ‘(one’s) hair’, ‘some leaves’, ‘the air (here)’.
                            <br><br>
                            ‘a season’ ‘a drop of water’ ‘different rivers’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="perspective" id="perspective1" value="perspective1"></td>
                <th><label class="form-check-label" for="perspective1">Agglomerative</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#apers1" aria-expanded="false" aria-controls="apers1">
                        There are some positive amount of instance(s) of the subject
                        </button>
                        <div id="apers1" class="accordion-collapse collapse">
                            The agglomerative is marked by the affix -r- as the last (or only) affix in Slot VI.  It indicates a neutral or fuzzy meaning in terms of number:  ‘at least one X / one or more X / any number of X’.  It is used when the specific number of an entity is irrelevant or the context of the utterance applies to either one or more than one of an entity.  It also is used to create mass nouns from non-count nouns, as stated in the previous paragraph, e.g., ‘some rice / an amount of rice’, ‘(some) hair’, ‘(some / an amount of) water’, ‘the leaves’. 
                            <br>
                            For verbs, the agglomerative distinguishes the same fuzzy “non-count” distinction as for nouns:  ‘some X-ing occurs/manifests / there’s some X-ing going on’ versus monadic ‘a single instance of X occurs/manifests’.
                            <br>
                            NOTE:  New Ithkuil does not have a Perspective corresponding to the plural ‘two or more’ meaning found in most Western languages.  If needed, plural number can be conveyed by Degrees 5 or 6 of the XX2 affix (see the accompanying Affixes document).
                            <br><br>
                            ‘one or more seasons’ / ‘any number of seasons’ ‘some water’ ‘at least one set of different rivers’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="perspective" id="perspective2" value="perspective2"></td>
                <th><label class="form-check-label" for="perspective2">Nomic</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#apers2" aria-expanded="false" aria-controls="apers2">
                        A general statement concerning all instances of the subject
                        </button>
                        <div id="apers2" class="accordion-collapse collapse">
                            The nomic is marked by the affix -w- in final position of Slot VI, unless it is the only affix in Slot VI, in which case the affix is -v-.  The nomic refers to a generic collective entity or archetype, containing all members or instantiations of a configurative set throughout space and time (or within a specified spatio-temporal context). Since it is all members being spoken of, and no individual members in particular, this category is mutually exclusive from the monadic or agglomerative.  For nouns, the nomic corresponds approximately to the several constructions used for referring to collective nouns in English, as seen in the sentences The dog is a noble beast, Clowns are what children love most, There is nothing like a tree.
                            <br>
                            With verbs, the nomic designates an action, event, or situation which describes a general law of nature or a persistently true condition or situation spoken of in general, without reference to a specific instance or occurrence of the activity (it is, in fact, all possible instances or occurrences that are being referred to). English has no specialized way of expressing such generic statements, generally using the simple present tense. Examples of usage would be The sun doesn't set on our planet, Mr. Okotele is sickly, In winter it snows a lot, That girl sings well. 
                            <br><br>
                            ‘a season’  (as a generic concept) ‘water’  (as a generic concept) ‘different rivers’  (as a generic concept)
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="perspective" id="perspective3" value="perspective3"></td>
                <th><label class="form-check-label" for="perspective3">Abstract</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#apers3" aria-expanded="false" aria-controls="apers3">
                        A general statement about the subject as a concept
                        </button>
                        <div id="apers3" class="accordion-collapse collapse">
                            The abstract is marked by the affix -y- in final position of Slot VI, unless it is the only affix in Slot VI, in which case the affix is -j-.  Similar to the formation of English abstract nouns using suffixes such as -hood or -ness, the abstract transforms a configurative category into an abstract concept considered in a non-spatial, timeless, numberless context. While only certain nouns in English can be made into abstracts via suffixes, all Ithkuil nouns in all Configurative categories can be made into abstracts, the translations of which must often be periphrastic in nature, e.g., grove → the idea of being a grove or “grovehood”; book → everything about books, having to do with books, involvement with books.
                            <br>
                            With verbs, the abstract is used in verbal constructions to create a temporal abstraction, where the temporal relationship of the action, event, or state to the present is irrelevant or inapplicable, similar to the way in which the English infinitive or gerund form (used as substitutes for a verb phrase) do not convey a specific tense in the following sentences:  Singing is not his strong suit; It makes no sense to worry about it; I can't stand her pouting. As a result, the abstract acts as a “timeless” verb form which, much like these English infinitives and gerunds, operates in conjunction with a separate main verb in one of the other three perspectives. The abstract is often used in conjunction with certain moods of the verb (and Sec. 5.2) as well as the use of various “Modality” affixes (see the accompanying Affixes document) which convey hypothetical or unrealized situations, in which the temporal relationship to the present is arbitrary, inapplicable, or unknowable
                            <br><br>
                            ‘everything about a season / ”season-hood”’ ‘everything having to do with water’ ‘different rivers as an idea’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
        </table>
        <div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#essenceintro" aria-expanded="false" aria-controls="essenceintro">
                <p>Next to be considered is the Essence. This refers to whether the subject is a definite reality, or a hypothetical representation of a possible instance of the concept.</p>
                </button>
                <div id="essenceintro" class="accordion-collapse collapse">
                    Essence refers to a two-fold morphological distinction which has no counterpart in Western languages. It is best explained by reference to various English language illustrations. Compare the following pairs of English sentences:
                    <br><br>
                    1a) The boy ran off to sea.
                    <br>
                    1b) The boy who ran off to sea didn’t run off to sea.
                    <br>
                    2a) The dog you saw is to be sold tomorrow.
                    <br>
                    2b) The dog you saw doesn’t exist.
                    <br><br>
                    Sentences (1a) and (2a) appear to be straightforward sentences in terms of meaning and interpretation. However, at first blush, sentences (1b) and (2b) appear nonsensical, and it is not until we consider specialized contexts for these sentences that they make any sense. For example, (1b) would make sense if being spoken by an author reporting a change of mind about the plot for a story, while (2b) makes sense when spoken by a puzzled pet store owner in whose window you earlier saw a dog that is no longer there.
                    <br>
                    Why sentences such as (1b) and (2b) can have possible real-world meaning is because they in fact do not make reference to an actual boy or dog, but rather to hypothetical representations of a real-world boy and dog, being used as references back to those real-world counterparts from within an “alternative mental space” created psychologically (and implied linguistically) where events can be spoken about that are either unreal, as-yet-unrealized, or alternative versions of what really takes place. This alternative mental space, then, is essentially the psychological realm of both potential and imagination. In Western languages, such an alternative mental space is implied by context or indicated by certain lexical signals. One such group of lexical signals are the so-called “modal” verbs of English, e.g., must, can, should, etc. as seen in the following:
                    <br><br>
                    3) You must come home at once.
                    <br>
                    4) That girl can sing better than anybody.
                    <br>
                    5) We should attack at dawn.
                    <br><br>
                    Each of the above three sentences describe potential events, not actual real-world happenings that are occurring or have occurred. For example, in Sentence (3) no one has yet come home nor do we know whether coming home is even possible, in Sentence (4) the girl may never sing a single note ever again for all we know, and Sentence (5) gives us no information as to whether any attack will actually occur.
                    <br><br>
                    The morphological category of Essence explicitly distinguishes real-world actualities from their alternative, imagined or potential counterparts. The two essences are termed normal and representative, the former being the default essence denoting real-world nouns and verbs, the latter denoting alternative counterparts. By marking such counterparts explicitly, a speaker can express any noun or verb as referring to a real-world versus alternative manifestation, without having the listener infer such from an explanatory context.
                    <br>
                    Essence is as part of the CA affix-complex which also indicates Configuration, Affiliation and Perspective and Extension.   normal essence is unmarked (i.e., it is the absence of any Essence affix that indicates normal essence.  representative  essence is shown by changing the value of the Perspective affix at the end of the CA affix-complex:  change the monadic affix from null to -l-, unless all other CA affixes are null, in which case change the monadic affix to the standalone value of -tļ-; change the agglomerative affix from -r- to -ř-; change the nomic affix from -w- to -m- unless immediately preceded by a consonant + t, a consonant + p, or a consonant + k, in which case change the nomic affix to -h-; change the abstract affix from -y- to -n-, unless immediately preceded by a consonant + t, a consonant + p, or a consonant + k, in which case change the nomic affix to -ç-.
                    <br><br>
                    "see" is Normal: ‘The clown sees what he thinks is/imagines to be ghost.’
                    <br>
                    "see" is Representative: ‘The clown imagines he is seeing a ghost.’
                </div>
            </div>
        </div>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="essence" id="essence0" value="essence0"></td>
                <th><label class="form-check-label" for="essence0">Normal</label></th>
                <td>The subject is real</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="essence" id="essence1" value="essence1"></td>
                <th><label class="form-check-label" for="essence1">Representative</label></th>
                <td>The subject is a hypothetical consideration of a possible occurence</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.innerHTML = `<div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#essenceintro" aria-expanded="false" aria-controls="essenceintro">
                The Extension defines what part of the subject is the focus.
                </button>
                <div id="essenceintro" class="accordion-collapse collapse">
                    Extension is another morphological category for which there is no exact equivalent in other languages. It applies to all formatives and indicates the manner in which the noun or verb is being considered in terms of spatial or temporal extent or boundaries.  Another way to put it is that Extension indicates what “part” of an entity/act/event/state is being addressed or focused on.  Extension is shown as part of a formative’s CA affix in Slot VI which also indicates Configuration, Affiliation, Perspective and Essence.  There are six extensions: delimitive, proximal, inceptive, attenuative, graduative, and depletive.
                </div>
            </div>
        </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext0" value="ext0"></td>
                <th><label class="form-check-label" for="ext0">Deliminative</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aextension0" aria-expanded="false" aria-controls="aextension0">
                        The subject is being considered in its entirety, as a fully defined concept
                        </button>
                        <div id="aextension0" class="accordion-collapse collapse">
                            The delimitive extension indicates that a noun is being spoken of in its contextual entirety as a discrete entity with clear spatio-temporal boundaries, with no emphasis on any particular portion, edge, boundary, limit, or manifestation beyond the context at hand. It can be considered the neutral or default view, e.g., a tree, a grove, a set of books, an army. To illustrate a contextual example, the English sentence He climbed the ladder would be translated with the word ladder in the delimitive to show it is being considered as a whole. With verbs, this extension indicates that the act, state, or event is being considered in its entirety, from beginning to end, e.g., She diets every winter (i.e., she starts and finishes each diet).
                    <br>
                    The delimitive can be thought of as an expanse of spacetime that has definite beginning and ending points, beyond which the noun or verb does not exist or occur. The figure at right illustrates the spatio-temporal relationship of a concept in the delimitive to the context at-hand (i.e., the spatio-temporal “present”).
                    <br>
                    The delimitive is shown by a null affix, i.e., it is the absence of an Extension affix in the CA affix-complex that indicates  delimitive extension.
                    <br><br>
                    ‘a river’ ‘a situation’ ‘a tunnel’ ‘an explanation’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext1" value="ext1"></td>
                <th><label class="form-check-label" for="ext1">Proximal</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aextension1" aria-expanded="false" aria-controls="aextension1">
                        Only an unspecified portion of the subject is being considered
                        </button>
                        <div id="aextension1" class="accordion-collapse collapse">
                            The proximal extension indicates that a noun is being spoken of not in its entirety, but rather only in terms of the portion, duration, subset, or aspect which is relevant to the context at hand. It would be used to translate the words tree, journey, and ladder in the sentences That tree is hard there (e.g., in the spot where I hit against it), She lost weight during her journey, or He climbed on the ladder (i.e., it is not relevant to the context to know if he made it all the way to the top).
                    <br>
                    Note that in these sentences, the proximal does not refer to a specific or delineated piece, part, or component of the tree or ladder, but rather to the fact that delineated boundaries such as the ends of the ladder or the entirety of the tree are not relevant or applicable to the context at hand. With verbs, this extension signifies that it is not the entirety of an act, state, or event which is being considered, but rather the spatial extent or durational period of the act, state, or event relevant to the context, e.g., She’s on a diet every winter (i.e., focus on “having to live on” a diet, not the total time spent dieting from start to finish). The figure at right illustrates the spatio-temporal relationship of a noun or verbal concept in the proximal to the context at-hand (i.e., the spatio-temporal “present”).
                    <br>
                    The proximal is shown by the affix -t-, placed between the Configuration affix and the Perspective affix in the CA affix-complex.  However, if the Configuration affix is null (i.e., the Configuration of the word is uniplex), then the  proximal affix is -d-.
                    <br><br>
                    ‘a section/stretch of (a) river’ ‘the midst of a situation’ ‘an area/section of a transportation system’ ‘a portion of an explanation’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext2" value="ext2"></td>
                <th><label class="form-check-label" for="ext2">Inceptive</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aextension2" aria-expanded="false" aria-controls="aextension2">
                        The beginning of the concept is being considered, as a definite beginning
                        </button>
                        <div id="aextension2" class="accordion-collapse collapse">
                            The inceptive extension focuses on the closest boundary, the beginning, initiation, or the immediately accessible portion of a noun or verb, without focusing on the boundaries of the remainder. It would be used in translating the nouns tunnel, song, desert, daybreak and plan in the following sentences: We looked into (the mouth of) the tunnel, He recognizes that song (i.e., from the first few notes), They came upon (an expanse of) desert, Let’s wait for daybreak, I’m working out a plan (i.e., that I just thought of). In verbal contexts it would correspond to the English ‘to begin (to)…’ or ‘to start (to)…’ as in He began reading, It’s starting to molt, She goes on a diet every winter, or He initiated a process of seduction.
                    <br>
                    The inceptive is shown by the affix -k-, placed between the Configuration affix and the Perspective affix in the CA affix-complex.  However, if the Configuration affix is null (i.e., the Configuration of the word is uniplex), then the  inceptive affix is -g-.
                    <br><br>
                    ‘the source of a river’ ‘the beginning of a situation’ ‘the initial part of a transportation system’ ‘the start of an explanation’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext3" value="ext3"></td>
                <th><label class="form-check-label" for="ext3">Attenuative</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aextension3" aria-expanded="false" aria-controls="aextension3">
                        The end of the concept is being considered, as a definite end
                        </button>
                        <div id="aextension3" class="accordion-collapse collapse">
                            The attenuative extension focuses on the end, termination, last portion, or trailing boundary of a noun, without focusing on the preceding or previously existing state of the noun. It would be used in translating the words water, story, and arrival in the sentences There’s no water (i.e., we ran out), I like the end of that story, and We await your arrival. With verbs, it is illustrated by the sentences It finished molting or She’s come off her diet.
                    <br>
                    The attenuative is shown by the affix -p-, placed between the Configuration affix and the Perspective affix in the CA affix-complex.  However, if the Configuration affix is null (i.e., the Configuration of the word is uniplex), then the  attenuative affix is -b-.
                    <br><br>
                    ‘the end of a river’ ‘a situation’s end’ ‘end of a transportation system’ ‘the end of an explanation’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext4" value="ext4"></td>
                <th><label class="form-check-label" for="ext4">Graduative</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aextension4" aria-expanded="false" aria-controls="aextension4">
                        The beginning of the concept is being considered, as a gradual beginning
                        </button>
                        <div id="aextension4" class="accordion-collapse collapse">
                            The graduative extension focuses on a diffuse, extended “fade-in” or gradual onset of a noun. It would be used in translating the words darkness, wonder, and music in the following sentences: Darkness came upon us, I felt a growing sense of wonder, The music was very soft at first. With verbs it is illustrated by verbs and phrases such as to fade in, to start gradually, to build up, and similar notions, e.g., She’s been eating more and more lately.
                    <br>
                    The graduative is shown by the affix -g-, placed between the Configuration affix and the Perspective affix in the CA affix-complex.  However, if the Configuration affix is null (i.e., the Configuration of the word is uniplex), then the  graduative affix is -gz-.
                    <br><br>
                    ‘the headwaters of a river’ ‘an evolving situation’ ‘a developing transportation system’ ‘a gradual explanation’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext5" value="ext5"></td>
                <th><label class="form-check-label" for="ext5">Depletive</label></th>
                <td>
                <div class="accordion accordion-flush">
                    <div class="accordion-item">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aextension5" aria-expanded="false" aria-controls="aextension5">
                        The end of the concept is being concerned, as a gradual end
                        </button>
                        <div id="aextension5" class="accordion-collapse collapse">
                            The depletive extension is the inverse of the graduative above, focusing on the terminal boundary or “trailing” edge of a noun, where this terminus is ill-defined, “diffuse” or extended to some degree, (i.e. the at-hand context of the noun “peters out” or terminates gradually). Essentially, it applies to any context involving actual or figurative fading. It would be used in translating the words water, strength, and twilight in the sentences He drank the last of the water, I have little strength left, She disappeared into the twilight. With verbs, it is exemplified by the phrases to wind down, to fade out, to disappear gradually and similar notions, e.g., She’s eating less and less these days.
                    <br>
                    The depletive is shown by the affix -b-, placed between the Configuration affix and the Perspective affix in the CA affix-complex.  However, if the Configuration affix is null (i.e., the Configuration of the word is uniplex), then the  depletive affix is -bz-.
                    <br><br>
                    ‘the mouth of a river’ ‘last vestiges of a situation’ ‘decline of a transportation system’ ‘the unraveling of an explanation’
                        </div>
                    </div>
                </div>
                </td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.innerHTML = `<div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#versionintro" aria-expanded="false" aria-controls="versionintro">
        The Version refers to whether the subject is goal-oriented or not.
        </button>
        <div id="versionintro" class="accordion-collapse collapse">
            Version refers to a two-way distinction known in linguistics as “telicity”, i.e., whether or not an entity, act, event, or state is goal- or result-oriented.  Version addresses semantic distinctions which are usually rendered by lexical differentiation (i.e., word choice) in languages such as English. The two Versions are processual and completive, as described below. The dynamism of Version can be seen in the following comparisons:
            <br><br>
            <b>PROCESSUAL → COMPLETIVE</b>
<table>
<tr>
<td>
to hunt → to hunt down
</td>
<td>
to be losing → to lose
</td>
<td>
to study → to learn
</td>
</tr>
<tr>
<td>
to be winning → to win
</td>
<td>
to strive for → to accomplish, achieve
</td>
<td>
to risk → to defeat the odds; win
</td>
</tr>
<tr>
<td>
to work → to build, construct, make
</td>
<td>
to displace; infiltrate → infest, to take over; vanquish
</td>
<td>
to pour out → to drain
</td>
</tr>
<tr>
<td>
to remove (incrementally) → to eliminate
</td>
<td>
to increase → to maximize
</td>
<td>
to read → to read to the end; finish reading
</td>
</tr>
<tr>
<td>
to decrease → minimize
</td>
<td>
to flank → to surround
</td>
<td>
to enlarge → to make gigantic
</td>
</tr>
<tr>
<td>
to spread upon or over → to cover, engulf, envelop
</td>
<td>
to shrink → miniaturize
</td>
<td>
to chase → to catch up to
</td>
</tr>
<tr>
<td>
to eat → eat all up
</td>
<td>
to pursue → to capture
</td>
<td>
to compete → to win
</td>
</tr>
<tr>
<td>
to be pregnant → to give birth
</td>
<td>
to throw at → to hit (with a throw)
</td>
<td>
to run low on → to run out of, deplete
</td>
</tr>
<tr>
<td>
to grow → to grow up
</td>
<td>
to use → use up
</td>
<td>
to possess, hold → to keep
</td>
</tr>
<tr>
<td>
to tear/ rip → to tear/rip up or to pieces
</td>
<td>
to join together → to unify
</td>
<td>
to accelerate, speed up → to achieve maximum speed
</td>
</tr>
<tr>
<td>
to pour into → to fill (up)
</td>
<td>
to bleed → to bleed to death
</td>
<td>
to run → to run all the way
</td>
</tr>
<tr>
<td>
to descend, go down → to get to the bottom
</td>
<td>
to brighten → to illuminate
</td>
<td>
to decelerate, slow down → to stop
</td>
</tr>
<tr>
<td>
to search for, seek → to find
</td>
<td>
to polish → to burnish
</td>
<td>
to practice → to perfect
</td>
</tr>
<tr>
<td>
to darken → to make dark
</td>
<td>
to ascend, rise → to reach the top
</td>
<td>
to explore → to discove
</td>
</tr>
</table>
        </div>
    </div>
</div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="vers" id="vers0" value="vers0"></td>
                <th><label class="form-check-label" for="vers0">Processual</label></th>
                <td>
                <div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avers0" aria-expanded="false" aria-controls="avers0">
        The subject is an end of itself
        </button>
        <div id="avers0" class="accordion-collapse collapse">
            The processual is the default version and is unmarked.  It describes all objects, entities, acts, conditions, or events which are ends in themselves and not goal-oriented, i.e., are not focused on an anticipated outcome or final purpose toward which a progressive effort is being made.
            <br><br>
            ‘My cousin studied the Ithkuil language.’
        </div>
    </div>
</div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vers" id="vers1" value="vers1"></td>
                <th><label class="form-check-label" for="vers1">Completive</label></th>
                <td>
                <div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avers1" aria-expanded="false" aria-controls="avers1">
        The subject is intended to achieve a result
        </button>
        <div id="avers1" class="accordion-collapse collapse">
            The completive version describes acts, conditions, or events which achieve, or are intended to achieve, an anticipated outcome, i.e., which are oriented toward the achievement of some purpose, outcome, or final state. Such a distinction is usually handled by word choice in Western languages.
            <br><br>
            ‘My cousin learned the Ithkuil language.’
        </div>
    </div>
</div>
                </td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let vers = document.getElementsByName("vers");
    for (let i = 0; i < 2; i++) {
        vers[i].addEventListener('click', function() {
            versModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase7);
}

function versModifyer(i){
    let versBox = document.getElementById("builderBox2");
    if (i == 1) {
        switch (versBox.textContent) {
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
        switch (versBox.textContent) {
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

//Phase 7: Function
function phase7() {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#functionintro" aria-expanded="false" aria-controls="functionintro">
        The Function of your word shows whether the subject is a static state or changes dynamically.
        </button>
        <div id="functionintro" class="accordion-collapse collapse">
            Function refers to a two-way distinction as to whether the meaning of a formative refers to a static existential or psychological state, or a dynamic action or event.   The distinction between STATIVE vs. DYNAMIC function is both objective and subjective.  Certain contextual situations require one or the other, while for other contextual situations, either STATIVE or DYNAMIC Function can be used with each having a different meaning/interpretation.
            <br>
            Function is marked by the VR affix in Slot IV of the formative.  Note that this VR affix is a triple-purposed affix; besides Function it also indicates one of four Specifications (see Sec. 2.4.4), as well as one of four Contexts (see Sec. 3.9).  The full array of the 32 different VR affixes is shown in the table in Sec. 3.9.
        </div>
    </div>
</div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="funct" id="funct0" value="funct0"></td>
                <th><label class="form-check-label" for="funct0">Stative</label></th>
                <td>
                <div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#afunction0" aria-expanded="false" aria-controls="afunction0">
        The subject is a static state
        </button>
        <div id="afunction0" class="accordion-collapse collapse">
            As a general rule, stative function indicates that the formative refers to a static unchanging entity (at least within the duration of the contextual situation being referred to).  The following would be marked for stative function:
<br>
<ul>
<li>Nouns (i.e., formatives having VC case-marking in Slot IX) denoting physically tangible objects/entities being referred to only as a means of identifying them (i.e., any motion or change or usage being undergone by the object/entity is irrelevant to the speaker’s intent), e.g., a ball, a tree, a rock, a person, a cloud, etc.</li>
<li>Nouns referring to collective, affective, intangible or abstract entities being referred to only as a means of identifying them (i.e., any change, motion or usage associated with the object/entity is irrelevant to the speaker’s intent), e.g., a crowd, a thought, an emotional state, a situation, a monarchical form of government, beauty as a concept, an aesthetic experience, an affective sensation, etc.</li>
<li>Nouns referring to tangible actions/movements/motions/changes that the speaker is only referencing as a gestalt-like bounded entity (having an implied duration or spatial boundary) where the fact that the entity involves change/motion/movement/action/growth is irrelevant, e.g., (an instance/state of) laughter, (a pattern of) ocean waves, a conversation, (being out) fishing, (being out for) a walk, (an instance of) reading, (an instance/state of) hammering (going on), a meal [as an event, not a process], etc.</li>
<li>Verbs (i.e., unframed formatives marked for VK Illocution/Expectation/Validation or framed formatives) which naturally refer to a non-dynamic unchanging state (at least within the duration/scope of the speaker’s intended context), including states of identification, denotation, description.  Examples:</li>
<li style="list-style-type: circle;">She is a dancer;  The sky is/appears orange;  The sunset is beautiful; My name is Joe/I am called Joe; The box contains nails; You look terrible; I am reading; Money symbolizes evil; Unhappiness indicates failure; Disease is rampant in that city; Proper nutrition goes hand in hand with healthy children.</li></ul>
        </div>
    </div>
</div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="funct" id="funct1" value="funct1"></td>
                <th><label class="form-check-label" for="funct1">Dynamic</label></th>
                <td>
                <div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#afunction1" aria-expanded="false" aria-controls="afunction1">
        The subect has change intrinsic to it
        </button>
        <div id="afunction1" class="accordion-collapse collapse">
            As a general rule, dynamic function indicates that the formative refers to an action/movement/motion/change or a state involving change/motion/movement/action in which the change/motion/movement/action is relevant to the speaker’s intended meaning.  For contexts in which a grammatical patient is involved (marked by inducive, affective, or absolutive case), the dynamic function implies a tangible effect/impact/change undergone by the patient as a result.  the following would be marked for dynamic Function:
<ul><li>Nouns referring to states involving change/motion/movement/action in which the change/motion/movement/action is relevant to the speaker’s intended meaning.  Translations of such dynamic-marked nouns into English will often involve a gerund form or a paraphrastic form emphasizing the verbal derivation (in English) of such a noun.  Examples:  the (raging of the) storm; dancing; problem-solving; a meal [as a process], etc.</li>
<li>Verbs involving change/motion/movement/action in which the change/motion/movement/action is relevant to the speaker’s intended meaning, especially those involving an agent/enabler and a patient.</li></ul>
Note that in many cases, a particular formative may take either stative or dynamic Function, resulting in subtly different meanings/translations as shown in the following examples.
<table><tr>
<td>STATIVE</td>
<td>DYNAMIC</td></tr>
<tr><td>‘He has/shows/is showing common sense.’</td>
<td>‘He uses/exercises/is demonstrating common sense.’<br>
[*if emphasizing the resulting beneficial change in state]</td></tr>
<tr><td>‘Her passion is dance / She feels passionate about dance.’</td>
<td>‘Her passion is dancing / She feels passionate about dancing.’</td></tr>
<tr><td>Disease is rampant there.</td>
<td>Disease runs rampant there.</td></tr>
<tr><td>They are having a meal.</td>
<td>They are eating a meal.</td></tr>
<tr><td>I make the child wear a jacket.</td>
<td>I  put a jacket on the child / I dress the child in a jacket.</td></tr>
<tr><td>The child is speaking (in) Spanish.</td>
<td>The child is saying something in Spanish.*<br>
[*This meaning can also be conveyed by using CTE Specification:  mülá]</td></tr>
<tr><td>The cheetah is running.<br>
[The implication being merely to highlight the current state of the animal, e.g., to focus on its speed or grace, that running is characteristic of the species, etc.]</td>
<td>The cheetah is running.<br>
[The implication being to highlight that it is acting to  chase prey, to reach a destination, to flee a predator, etc.]</td></tr></table>
        </div>
    </div>
</div>
                </td>
            </tr>
        </table>
        <div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#contextintro" aria-expanded="false" aria-controls="contextintro">
        <p>The Context of your word refers to the characteristics of features being implied by the word.</p>
        </button>
        <div id="contextintro" class="accordion-collapse collapse">
            Context is another morphological category with no equivalent in other languages. It indicates what tangible or intangible features or aspects of a formative are being psychologically implied in any given utterance. There is no way to show this in translation other than by paraphrase. There are four contexts: the existential, the functional, the representational, and the amalgamative, explained in Sections 3.9.1 through 3.9.4 below.
<br>
Context is shown by modification of the Slot II Vowel-form.  This is the vowel-form that also indicates Specification (see Sec. 2.4.4) and Function (see Sec. 3.8).
        </div>
    </div>
</div>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="cont" id="cont0" value="cont0"></td>
                <th><label class="form-check-label" for="cont0">Existential</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acontext0" aria-expanded="false" aria-controls="acontext0">
            The subject has a physical, objective existence
            </button>
            <div id="acontext0" class="accordion-collapse collapse">
                This existential is the default Context and focuses on those features of a noun or verb which are ontologically objective, i.e., those that exist irrespective of any observers, opinions, interpretations, beliefs or attitudes. Similarly excluded from consideration in the existential is any notion of a noun’s use, function, role or benefit. The existential serves only to point out the mere existence of a noun as a tangible, objective entity under discussion. It is thus used to offer mere identification of a noun or verb.
<br>
For example, consider the sentence A cat ran past the doorway. If the words corresponding to cat, run, and doorway are in the existential, then the sentence merely describes an objective scene. No implication is intended concerning the subjective nature of the two entities or the action involved. The sentence is merely stating that two entities currently have a certain dynamic spatial relationship to each other; those two entities happen to be a cat and a doorway, and the running merely conveys the nature of the spatial relationship.
<br><br>
‘The cat ran past the doorway.’  [ = neutral description of physical scene only]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cont" id="cont1" value="cont1"></td>
                <th><label class="form-check-label" for="cont1">Functional</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acontext1" aria-expanded="false" aria-controls="acontext1">
            The subject has subjective, contextual significance
            </button>
            <div id="acontext1" class="accordion-collapse collapse">
                The functional context focuses on those features of a formative that are defined socially by ideas, attitudes, beliefs, opinions, convention, cultural status, use, function, benefit, etc. It serves to identify not what a noun existentially is, but to show that the noun has specific (and subjective) contextual meaning, relevance or purpose.
<br>
For example, in our previous sentence  A cat ran past the doorway, if we now place the cat, doorway, and act of running each into the functional, the ‘cat’ no longer simply identifies a participant, it makes its being a cat (as opposed to say, a dog) significant, e.g., because the speaker may fear cats, or because the cat could get into the room and ruin the furniture, or because cats are associated with mystery, or because a neighbor has been looking for a lost cat, etc. The ‘doorway’ now conveys its purpose as an entry, reinforcing what the cat may do upon entering. Likewise, the verb ‘ran’ in the functional now implies the furtive nature of the cat.
<br><br>
‘The cat ran past the doorway.’  [ = focus on the personal or social meaning/significance of the cat, the running past, and the doorway]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cont" id="cont2" value="cont2"></td>
                <th><label class="form-check-label" for="cont2">Representational</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acontext2" aria-expanded="false" aria-controls="acontext2">
            The subject has metaphorical or symbolic meaning, as opposed to refering to its literal interpretation
            </button>
            <div id="acontext2" class="accordion-collapse collapse">
                The representational context focuses on a formative as a symbol, metaphor, or metonym, in that it indicates that the formative is serving as a representation or substitute for some other concept or entity which is abstractly associated with it. For example, the metaphorical connotations of the English sentence That pinstripe-suited dog is checking out a kitty, can be equally conveyed in Ithkuil by inflecting the words for ‘dog and ‘kitty’ into the representational context. The representational is one of several ways that Ithkuil overtly renders all metaphorical, symbolic, or metonymic usages (from a grammatical standpoint).
<br><br>
‘The cat ran past the doorway.’  [ = connotes that the cat, the running past, and the doorway are metaphors]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cont" id="cont3" value="cont3"></td>
                <th><label class="form-check-label" for="cont3">Amalgamative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acontext3" aria-expanded="false" aria-controls="acontext3">
            The subject has significance both as itself and as a representation of all instances of the subject
            </button>
            <div id="acontext3" class="accordion-collapse collapse">
                The amalgamative context is the most abstract and difficult to understand from a Western linguistic perspective. It focuses on the systemic, holistic, gestalt-like, componential nature of a formative, implying that its objective and subjective totality is derived synergistically from (or as an emergent property of) the interrelationships between all of its parts, not just in terms of a static momentary appraisal, but in consideration of the entire developmental history of the noun and any interactions and relationships it has (whether past, present or potential) within the larger context of the world. Its use indicates the speaker is inviting the hearer to subjectively consider all the subjective wonder, emotional nuances, psychological ramifications and/or philosophical implications associated with the noun’s existence, purpose, or function, as being a world unto itself, intrinsically interconnected with the wider world beyond it on many levels.
<br>
Thus the amalgamative version of our sentence The cat ran past the doorway would take on quite melodramatic implications, with the cat being representative of everything about cats and all they stand for, the doorway as being representative of the nature of doorways as portals of change, thresholds of departure, and the juncture of past and the future, while the act of running becomes representative of flight from enemies, rapidity of movement, the body at maximum energy expenditure, etc.
<br><br>
‘The cat ran past the doorway.’  [ = connotes a focus on the emotional impact plus cultural significance of the event]
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let funct = document.getElementsByName("funct");
    let cont = document.getElementsByName("cont");
    let tracker = [0, 0, 0];
    let functBox = document.getElementById("builderBox4");
    switch (functBox.textContent) {
        case "a":
            tracker[1] = 1;
            break;
        case "ä":
            tracker[1] = 2;
            break;
        case "e":
            tracker[1] = 3;
            break;
        case "i":
            tracker[1] = 4;
            break;
    }
    for (let i = 0; i < 2; i++) {
        funct[i].addEventListener('click', function() {
            tracker[0] = i + 1;
            functModifyer(tracker);
        });
    }
    for (let i = 0; i < 4; i++) {
        cont[i].addEventListener('click', function() {
            tracker[2] = i + 1;
            functModifyer(tracker);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase8);
}

function functModifyer(tracker){
    let functBox = document.getElementById("builderBox4");
    if (tracker[0] == 0 || tracker[1] == 0 || tracker[2] == 0) {
        return;
    }
    let functMatrix = [
        [//Stative
            ["a", "ai", "ia", "ao"],//Basic: Existential, Functional, Representational, Amalgamative
            ["ä", "au", "ie", "aö"],//Contential
            ["e", "ei", "io", "eo"],//Constitutive
            ["i", "eu", "iö", "eö"]//Objective
        ],
        [//Dynamic
            ["u", "ui", "ua", "oa"],
            ["ü", "iu", "ue", "öa"],
            ["o", "oi", "uo", "oe"],
            ["ö", "ou", "uö", "öe"]
        ]
    ]; 
    functBox.textContent = functMatrix[tracker[0] - 1][tracker[1] - 1][tracker[2] - 1];
}

//Phase 8: the choice between case and illocution (validation is only on the first illocution)
function phase8() {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `Now, you need to choose whether your word will use case or illocution.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="choice" id="choice0" value="choice0"></td>
                <th><label class="form-check-label" for="choice0">Case</label></th>
                <td><div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#caseintro" aria-expanded="false" aria-controls="caseintro">
        The Case refers to what roles nouns take in the scene described by your word
        </button>
        <div id="caseintro" class="accordion-collapse collapse">
            Anyone who has studied German, Latin, Russian, Classical Greek or Sanskrit, is familiar with the concept of Case. Case generally refers to a morphological scheme in which a noun, whether via internal mutation of its phonemes or via affixes, shows what grammatical “role” it plays in the phrase or sentence in which it appears. For example, in the English sentence It was me she saw, the use of the word ‘she’ as opposed to ‘her’ and the use of ‘me’ as opposed to ‘I’ distinguishes the subject of the sentence (the person seeing) from the object of the verb (the one being seen). Similarly, in the German sentence Der Bruder des Knaben sah den Mann (= ‘The boy’s brother saw the man’), the words ‘der’, ‘des’ and ‘den’ distinguish the subject of the sentence ‘brother’ (nominative case) from the possessor ‘boy’ (genitive case) from the object ‘man’ (accusative case).
<br>
The concept of “case” can extend far beyond the notions of subject, object and possessor. Depending on the particular language, there may be noun cases which specify the location or position of a noun, whether a noun accompanies another or derives from another or is the recipient of another. In general, noun cases in those languages which rely upon them often substitute for what in English is accomplished using prepositions or prepositional phrases.
<br>
There are 68 cases in New Ithkuil, each marked on a formative by a vocalic affix in Slot IX.  The individual cases are described below in Sections 4.2 through 4.9.  However, before doing so, it will be helpful to first discuss the relationship between case and semantic role, as well as the notion of argument structure.
<br><br>
In most languages, case operates at the surface structure level of language to signify arbitrary grammatical relations such as subject, direct object, indirect object. The deeper level of “semantic role” is ignored in terms of morphological designations. The notion of semantic role can be illustrated by the following set of sentences:
<br><br>
(1a) John opened the door with the key.<br>
(1b) The key opened the door.<br>
(1c) The wind opened the door.<br>
(1d) The door opened.
<br><br>
In each of these sentences case is assigned based on “slot”, i.e., the position of the nouns relative to the verb, irrespective of their semantic roles. Thus the “subjects” of the sentences are, respectively, John, the key, the wind, and the door. Yet it can be seen that, semantically speaking, these four sentences are interrelated in a causal way. Specifically, Sentence (1b) results directly from sentence (1a), and sentence (1d) results directly from either (1b) or (1c). We see that the case of the noun ‘key’ in sentence (1a) is prepositional, while in sentence (1b) it is the subject. Yet, the key plays the same semantic role in both sentences: the physical instrument by which the act of opening is accomplished. As for the noun ‘door,’ it is marked as a direct object in the first three sentences and as a subject in the fourth, even though its semantic role in all four sentences never changes, i.e., it is the noun which undergoes a change in its state as a result of the act of opening. The noun ‘John’ in sentence (1a) is marked as a subject, the same case as ‘key’ in (1b), the ‘wind’ in (1c) and the ‘door’ in (1d), yet the semantic role of ‘John’ is entirely different than the role of ‘key’ in (1b) and different again from ‘door’ in (1c), i.e., John is acting as the conscious, deliberate initiator of the act of opening. Finally, the noun ‘wind’ in (1c), while marked as a subject, operates in yet another semantic role distinct from the subjects of the other sentences, i.e., an inanimate, blind force of nature which, while being the underlying cause of the act of opening, can make no conscious or willed choice to initiate such action.
<br><br>
The case structures of Western languages mark positional slot (i.e., grammatical relations) only, and have no overt way to indicate semantic role, thus providing no way of showing the intuitive causal relationship between sets of sentences like those above. In New Ithkuil, however, the case of a noun is based on its underlying semantic role, not its syntactic position in the sentence relative to the verb. These semantic roles reflect a more fundamental or primary level of language irrespective of the surface case marking of nouns in other languages. Thus New Ithkuil noun declension more accurately reflects the underlying semantic function of nouns in sentences.
<br>
The following semantic roles are marked by noun cases in New Ithkuil. They correspond roughly to the “subjects” and “objects” of Western languages:
<br><br>
<b>Agent:</b> The animate, (and usually conscious and deliberate) initiator of an act which results in another noun undergoing a consequent change in state or behavior, e.g., ‘John’ in Sentence (1a) above.
<br>
<b>Force:</b> An inanimate, unwilled cause of an act such as a force of nature like ‘wind’ in Sentence (1c) above.
<br>
<b>Instrument:</b> The noun which functions as the physical means or tool by which an act is initiated or performed, e.g., ‘key’ in Sentences (1a) and (1b) above.
<br>
<b>Patient:</b> The noun which undergoes a change in state or behavior as a result of an act initiated or caused by itself or by another noun, e.g., ‘door’ in all four sentences above.
<br><br>
Additional semantic roles corresponding to subjects and objects in Western languages exist in New Ithkuil as overt noun cases. These include the roles of enabler, experiencer, stimulus, recipient, and content, and are explained below using the following set of sentences as illustrations.
<br><br>
(2a)  Mary hits the children.<br>
(2b)  Mary entertains the children.<br>
(2c)  Mary sees the children.<br>
(2d)  Mary tells the children a story.<br>
(2e)  Mary wants children.
<br><br>
Examining these five sentences, we notice that the noun Mary is in the subject slot in all of them and the children is the direct object (except in the fourth sentence), even though the semantic roles of both nouns are entirely different in each of these five sentences. Beginning with Sentence (2a) we see that Mary is an agent which tangibly causes injury or pain to the children who obviously function in the role of patient. Thus (2a) is identical to sentence (1a) in terms of the roles portrayed by the subject and direct object.
<br>
In Sentence (2b) however, Mary entertains the children, there is a subtle distinction. At first we might consider Mary an agent who initiates a change in the children (i.e., the fact that they become entertained). But, in fact, the act of entertainment is not one whose result (enjoyment by the audience) can be guaranteed by the party doing the entertaining. In fact, the result of the act of entertainment is not Mary’s to determine, but rather the children’s, based on whether they “feel” a sense of enjoyment at experiencing Mary’s act. And so, Mary is more like a patient here, not an agent, as she is undergoing a change in her state or behavior (she is performing an attempt to entertain) which she herself has chosen to initiate and undergo, yet the act has the potential to cause a resulting change in the children, the success of this motivation to be determined by the children, however, not Mary. Such a semantic role as Mary here is termed an enabler. And how do the children make the decision as to whether they are entertained or not (i.e., what is their semantic role?). Can the children deliberately or consciously choose to feel a sense of enjoyment, or are they not themselves unwilling “patients” to their own emotional reactions? In case grammar, a party such as the children who undergo an unwilled experience is termed an experiencer. Besides emotional reactions, such unwilled experiences include autonomic sensory perceptions (e.g., parties that see or hear because their eyes were open and pointed in a particular direction or who were within earshot of a sound), and autonomic bodily reactions or responses as well as proprioceptive sensations (e.g., coughing, sneezing, perspiring, feeling hot or cold, feeling pain, etc.).
<br>
This notion of experiencer is likewise illustrated by Sentence (2c) Mary sees the children, in which the verb ‘see’ denotes an automatic sensory experience, not a deliberately initiated action. In other words, it is the nature of the sense of sight to function automatically whenever a person is conscious and his/her eyes are open. The verb ‘see’ does not necessarily imply a conscious or deliberately willed action of “seeing” (as would be implied by the verb ‘to look [at]’). Therefore, the “action” is automatic and uninitiated; it is, in fact, not an action at all, but rather an experiential state which the person doing the seeing undergoes. In other words, the person seeing is actually a kind of “patient,” as it is he/she who undergoes the experience of (and physical or emotional reaction to) the particular sight. Such undergoers of sensory verbs and other unwilled states (e.g., emotional states or reactions, autonomic bodily reactions such as sneezing, physical states of sensation such as being hot or cold, etc.) are categorized in the role of experiencer. And what of the children’s role in sentence (2c)? Unlike the first three sentences, the children do not undergo any action. Certainly the process of “being seen” by Mary does not in itself cause a physical change or reaction of any kind in the entity being seen. Nor can the children be analyzed as “initiating” the act of sight, as they may be completely unaware that Mary is seeing them. As a result, the children’s semantic role is merely that of stimulus, a neutral, unwitting originating reason for the experiential state being undergone by the other noun participant.
<br>
In Sentence (2d) Mary tells the children a story, Mary is a patient who initiates the action which she herself undergoes, the telling of a story. The children do not undergo an unwilled emotional, sensory, or bodily reaction here, but rather are the passive and more or less willing recipient of information, the role of an “indirect object” in Western languages. The story, on the other hand, is merely a non-participatory abstract referent, whose role is termed content.
<br>
The role of content also applies to the children in Sentence (2e) Mary wants children, where they function as the “object” of Mary’s desire. Since no tangible action is occurring, nor are the children undergoing any result of change of state, nor need they be even aware of Mary’s desire, they are, like the story in sentence (2d), merely non-participatory referents. As for Mary’s role in (2e), the emotional state of desire, being unwilled, self-activating, and subjectively internal, creates a situation similar to an automatic sensory perception or autonomic body response; thus, Mary’s role is again that of experiencer.
<br><br>
In addition to case being based on semantic roles, New Ithkuil differs in another important respect from natural languages in that it does not have a default argument structure for its verbal formatives.  This is explained below.
<br>
The individual verbs of natural languages each have an implied argument structure, i.e., a pattern of how nouns (i.e., “arguments”) interact with the particular verb and what formal role (from a morpho-semantic perspective) each of those nouns plays in relation to the verb.  For example, the verb ‘hit’ in English implies the existence of an agent (i.e., someone doing the hitting) and a patient (i.e., someone undergoing the effect/result of the hitting), as in ‘He hit the dog.’  A different argument structure is illustrated by the verb ‘give’ which implies an agent doing the giving, a patient undergoing the receiving, and a noun functioning in the semantic role of content, i.e., the item being given/received.
<br>
The grammar of natural languages specifies the requirements of which arguments to a verb must be present for a sentence to be grammatical and which arguments are optional.  This is illustrated, for example, in the following English sentences (ungrammatical sentences are preceded by an asterisk): 
<br><br>
3a)      Sam gave the girl a book.<br>
3b)      Sam gave a book.<br>
3c)       Sam gave.<br>
3d)      * Sam gave the girl.  (Intended meaning:  Sam gave something to the girl.)<br>
3e)      * Gave the girl a book.  (Intended meaning:  The girl was given a book.)<br>
3f)       * Gave the girl.  (Intended meaning:  The girl was given something.)<br>
3g)      * Gave a book.  (Intended meaning:  Someone gave a book.)<br>
3h)      * Gave.  (Intended meaning:  Someone did some giving, or Giving occurred).
<br><br>
In sentence (3a), all three arguments to the verb ‘gave’ are expressed, while in sentence (3b) the patient/recipient has been deleted.  Sentence (3c) deletes both the patient/recipient and the content argument.  In sentence (3d) however, when we try to delete the content argument of book while preserving the patient/recipient, the sentence requires syntactic restructuring into Sam gave [something] to the girl in order to remain grammatical (the asterisk * in front of the sentence indicates it is ungrammatical).  Likewise, sentences (3e), (3f), (3g) and (3h) are ungrammatical when we try to delete the agent, as well as either or both of the other two arguments as well, requiring paraphrasing to make the intended meaning grammatical).
<br>
Compare the above group of sentences containing the verb ‘gave’ with the sentences below featuring the verb ‘broke’:
<br><br>
4a)    Tim broke the window with a hammer.<br>
4b)    Tim broke the window.<br>
4c)    The hammer broke the window.<br>
4d)    The window broke.<br>
4e)    * The hammer broke.  (Intended meaning:  The hammer broke something.)<br>
4f)    * Tim broke.  (Intended meaning:  Tim broke something, or Tim did some breaking.)
<br><br>
Notice how sentence (3c) above, Sam gave, is grammatical, but the similarly structured sentence (4f) Tim broke is not.  Conversely, notice in comparing sentences (4a) and (4d) that the patient window is grammatical in both object and subject slots, but similarly placing the patient girl from sentence (3a) into subject slot gives the ungrammatical sentence *The girl gave (with intended meaning:  The girl was given something or Someone gave the girl something.)
<br>
Other examples of constraints on argument structure in English are illustrated as follows:
<br>
‘Bill cut the cake with a knife’ can be shortened to ‘Bill cut the cake’, but the syntactically identical ‘She put the book on the shelf’ cannot be shortened to *’She put the book’.
<br>
‘Treatment healed my wounds’ can delete its agent to give ‘My wounds healed’, but the similar ‘Treatment cured my wounds’ does not allow agent-deletion to *’My wounds cured’.
<br>
As can be seen, languages such as English are very haphazard in the various constraints on argument structure applied to individual verbs.  Sometimes it is possible to delete arguments but at other times doing so results in an ungrammatical sentence, even though a semantically equivalent paraphrase exists. New Ithkuil has no such constraints on its argument structure.  As long as a sentence makes sense semantically and the relationships between explicit or implied arguments and their verb can be determined or inferred, then the New Ithkuil sentence will be grammatically permissible.  This is possible because its nouns are marked for semantically-based case, as well as the fact that verbs are marked for Function, a category we discussed in Section 3.8 above.
<br>
The example sentences above illustrate that the deletion of implied arguments requires a listener/reader to infer the existence of those arguments required for the sentence to make sense semantically.  New Ithkuil, like natural languages, allows for such deletion of implied arguments.  However, if necessary to avoid ambiguity, or to explicitly indicate the status of such deleted arguments, the language provides an affix to delineate the role of arguments inferred by the listener.  This affix, the SIA Staus of Inferred Arguments affix is listed in Sec. 4.2.11 below.
        </div>
    </div>
</div></td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="choice" id="choice1" value="choice1"></td>
                <th><label class="form-check-label" for="choice1">Illocution</label></th>
                <td>
                <div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#illocutionintro" aria-expanded="false" aria-controls="illocutionintro">
        The Illocution refers to the purpose of the statement being made
        </button>
        <div id="illocutionintro" class="accordion-collapse collapse">
            In addition to the five verbal categories shown in formative Slot VIII, as detailed in Chapter 5, there are two additional morphological categories that apply to verbal formatives — Illocution and Validation.  These categories are shown by the vocalic VK affix in Slot IX.  Note that in Chapter 4 above, we’ve already seen that Slot IX is used for the VC case affix for nouns.  The VK affix for verbs uses the same vowel-forms as affixes as the VC case affix — the distinction as to whether an affix in Slot IX is VC or VK is determined by the syllabic stress of the word.  If the word has ultimate stress (i.e., stress on the final syllable), the Slot IX value is VK ; otherwise, it is a VC case marker.  Sec. 6.1 below explains the categories of Illocution and Validation, while Sec. 6.1.3 below provides the Slot IX VK affix values denoting these categories.
            <br>
            Illocution refers to the type of “speech act” being made by a speaker, i.e., the purpose of the statement in terms of how the addressee is to interpret either its truth-value, or its requirements/demands upon the speaker in terms of a physical and/or psychological response.  There are nine illocutions.  Additionally, the first Illocution, ASSERTIVE, has eight sub-types relating to the evidentiary basis for the assertion (analyzed in Sec. 6.1.2 below under Validation).
        </div>
    </div>
</div>
                </td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let choice = document.getElementsByName("choice");
    let chooser = 0;
    for (let i = 0; i < 2; i++) {
        choice[i].addEventListener('click', function() {
            chooser = i + 1;
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        switch (chooser) {
            case 1:
                phase8_1();
                break;
            case 2:
                phase8_2();
                break;
        }
    });
}

//Phase 8_1: Case, which takes up the entirety of page 4
function phase8_1() {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#caseintro" aria-expanded="false" aria-controls="caseintro">
        The Case refers to what roles nouns take in the scene described by your word. There is only one case applied to the word, but they can be grouped into certain categories:
        </button>
        <div id="caseintro" class="accordion-collapse collapse">
            Anyone who has studied German, Latin, Russian, Classical Greek or Sanskrit, is familiar with the concept of Case. Case generally refers to a morphological scheme in which a noun, whether via internal mutation of its phonemes or via affixes, shows what grammatical “role” it plays in the phrase or sentence in which it appears. For example, in the English sentence It was me she saw, the use of the word ‘she’ as opposed to ‘her’ and the use of ‘me’ as opposed to ‘I’ distinguishes the subject of the sentence (the person seeing) from the object of the verb (the one being seen). Similarly, in the German sentence Der Bruder des Knaben sah den Mann (= ‘The boy’s brother saw the man’), the words ‘der’, ‘des’ and ‘den’ distinguish the subject of the sentence ‘brother’ (nominative case) from the possessor ‘boy’ (genitive case) from the object ‘man’ (accusative case).
<br>
The concept of “case” can extend far beyond the notions of subject, object and possessor. Depending on the particular language, there may be noun cases which specify the location or position of a noun, whether a noun accompanies another or derives from another or is the recipient of another. In general, noun cases in those languages which rely upon them often substitute for what in English is accomplished using prepositions or prepositional phrases.
<br>
There are 68 cases in New Ithkuil, each marked on a formative by a vocalic affix in Slot IX.  The individual cases are described below in Sections 4.2 through 4.9.  However, before doing so, it will be helpful to first discuss the relationship between case and semantic role, as well as the notion of argument structure.
<br><br>
In most languages, case operates at the surface structure level of language to signify arbitrary grammatical relations such as subject, direct object, indirect object. The deeper level of “semantic role” is ignored in terms of morphological designations. The notion of semantic role can be illustrated by the following set of sentences:
<br><br>
(1a) John opened the door with the key.<br>
(1b) The key opened the door.<br>
(1c) The wind opened the door.<br>
(1d) The door opened.
<br><br>
In each of these sentences case is assigned based on “slot”, i.e., the position of the nouns relative to the verb, irrespective of their semantic roles. Thus the “subjects” of the sentences are, respectively, John, the key, the wind, and the door. Yet it can be seen that, semantically speaking, these four sentences are interrelated in a causal way. Specifically, Sentence (1b) results directly from sentence (1a), and sentence (1d) results directly from either (1b) or (1c). We see that the case of the noun ‘key’ in sentence (1a) is prepositional, while in sentence (1b) it is the subject. Yet, the key plays the same semantic role in both sentences: the physical instrument by which the act of opening is accomplished. As for the noun ‘door,’ it is marked as a direct object in the first three sentences and as a subject in the fourth, even though its semantic role in all four sentences never changes, i.e., it is the noun which undergoes a change in its state as a result of the act of opening. The noun ‘John’ in sentence (1a) is marked as a subject, the same case as ‘key’ in (1b), the ‘wind’ in (1c) and the ‘door’ in (1d), yet the semantic role of ‘John’ is entirely different than the role of ‘key’ in (1b) and different again from ‘door’ in (1c), i.e., John is acting as the conscious, deliberate initiator of the act of opening. Finally, the noun ‘wind’ in (1c), while marked as a subject, operates in yet another semantic role distinct from the subjects of the other sentences, i.e., an inanimate, blind force of nature which, while being the underlying cause of the act of opening, can make no conscious or willed choice to initiate such action.
<br><br>
The case structures of Western languages mark positional slot (i.e., grammatical relations) only, and have no overt way to indicate semantic role, thus providing no way of showing the intuitive causal relationship between sets of sentences like those above. In New Ithkuil, however, the case of a noun is based on its underlying semantic role, not its syntactic position in the sentence relative to the verb. These semantic roles reflect a more fundamental or primary level of language irrespective of the surface case marking of nouns in other languages. Thus New Ithkuil noun declension more accurately reflects the underlying semantic function of nouns in sentences.
<br>
The following semantic roles are marked by noun cases in New Ithkuil. They correspond roughly to the “subjects” and “objects” of Western languages:
<br><br>
<b>Agent:</b> The animate, (and usually conscious and deliberate) initiator of an act which results in another noun undergoing a consequent change in state or behavior, e.g., ‘John’ in Sentence (1a) above.
<br>
<b>Force:</b> An inanimate, unwilled cause of an act such as a force of nature like ‘wind’ in Sentence (1c) above.
<br>
<b>Instrument:</b> The noun which functions as the physical means or tool by which an act is initiated or performed, e.g., ‘key’ in Sentences (1a) and (1b) above.
<br>
<b>Patient:</b> The noun which undergoes a change in state or behavior as a result of an act initiated or caused by itself or by another noun, e.g., ‘door’ in all four sentences above.
<br><br>
Additional semantic roles corresponding to subjects and objects in Western languages exist in New Ithkuil as overt noun cases. These include the roles of enabler, experiencer, stimulus, recipient, and content, and are explained below using the following set of sentences as illustrations.
<br><br>
(2a)  Mary hits the children.<br>
(2b)  Mary entertains the children.<br>
(2c)  Mary sees the children.<br>
(2d)  Mary tells the children a story.<br>
(2e)  Mary wants children.
<br><br>
Examining these five sentences, we notice that the noun Mary is in the subject slot in all of them and the children is the direct object (except in the fourth sentence), even though the semantic roles of both nouns are entirely different in each of these five sentences. Beginning with Sentence (2a) we see that Mary is an agent which tangibly causes injury or pain to the children who obviously function in the role of patient. Thus (2a) is identical to sentence (1a) in terms of the roles portrayed by the subject and direct object.
<br>
In Sentence (2b) however, Mary entertains the children, there is a subtle distinction. At first we might consider Mary an agent who initiates a change in the children (i.e., the fact that they become entertained). But, in fact, the act of entertainment is not one whose result (enjoyment by the audience) can be guaranteed by the party doing the entertaining. In fact, the result of the act of entertainment is not Mary’s to determine, but rather the children’s, based on whether they “feel” a sense of enjoyment at experiencing Mary’s act. And so, Mary is more like a patient here, not an agent, as she is undergoing a change in her state or behavior (she is performing an attempt to entertain) which she herself has chosen to initiate and undergo, yet the act has the potential to cause a resulting change in the children, the success of this motivation to be determined by the children, however, not Mary. Such a semantic role as Mary here is termed an enabler. And how do the children make the decision as to whether they are entertained or not (i.e., what is their semantic role?). Can the children deliberately or consciously choose to feel a sense of enjoyment, or are they not themselves unwilling “patients” to their own emotional reactions? In case grammar, a party such as the children who undergo an unwilled experience is termed an experiencer. Besides emotional reactions, such unwilled experiences include autonomic sensory perceptions (e.g., parties that see or hear because their eyes were open and pointed in a particular direction or who were within earshot of a sound), and autonomic bodily reactions or responses as well as proprioceptive sensations (e.g., coughing, sneezing, perspiring, feeling hot or cold, feeling pain, etc.).
<br>
This notion of experiencer is likewise illustrated by Sentence (2c) Mary sees the children, in which the verb ‘see’ denotes an automatic sensory experience, not a deliberately initiated action. In other words, it is the nature of the sense of sight to function automatically whenever a person is conscious and his/her eyes are open. The verb ‘see’ does not necessarily imply a conscious or deliberately willed action of “seeing” (as would be implied by the verb ‘to look [at]’). Therefore, the “action” is automatic and uninitiated; it is, in fact, not an action at all, but rather an experiential state which the person doing the seeing undergoes. In other words, the person seeing is actually a kind of “patient,” as it is he/she who undergoes the experience of (and physical or emotional reaction to) the particular sight. Such undergoers of sensory verbs and other unwilled states (e.g., emotional states or reactions, autonomic bodily reactions such as sneezing, physical states of sensation such as being hot or cold, etc.) are categorized in the role of experiencer. And what of the children’s role in sentence (2c)? Unlike the first three sentences, the children do not undergo any action. Certainly the process of “being seen” by Mary does not in itself cause a physical change or reaction of any kind in the entity being seen. Nor can the children be analyzed as “initiating” the act of sight, as they may be completely unaware that Mary is seeing them. As a result, the children’s semantic role is merely that of stimulus, a neutral, unwitting originating reason for the experiential state being undergone by the other noun participant.
<br>
In Sentence (2d) Mary tells the children a story, Mary is a patient who initiates the action which she herself undergoes, the telling of a story. The children do not undergo an unwilled emotional, sensory, or bodily reaction here, but rather are the passive and more or less willing recipient of information, the role of an “indirect object” in Western languages. The story, on the other hand, is merely a non-participatory abstract referent, whose role is termed content.
<br>
The role of content also applies to the children in Sentence (2e) Mary wants children, where they function as the “object” of Mary’s desire. Since no tangible action is occurring, nor are the children undergoing any result of change of state, nor need they be even aware of Mary’s desire, they are, like the story in sentence (2d), merely non-participatory referents. As for Mary’s role in (2e), the emotional state of desire, being unwilled, self-activating, and subjectively internal, creates a situation similar to an automatic sensory perception or autonomic body response; thus, Mary’s role is again that of experiencer.
<br><br>
In addition to case being based on semantic roles, New Ithkuil differs in another important respect from natural languages in that it does not have a default argument structure for its verbal formatives.  This is explained below.
<br>
The individual verbs of natural languages each have an implied argument structure, i.e., a pattern of how nouns (i.e., “arguments”) interact with the particular verb and what formal role (from a morpho-semantic perspective) each of those nouns plays in relation to the verb.  For example, the verb ‘hit’ in English implies the existence of an agent (i.e., someone doing the hitting) and a patient (i.e., someone undergoing the effect/result of the hitting), as in ‘He hit the dog.’  A different argument structure is illustrated by the verb ‘give’ which implies an agent doing the giving, a patient undergoing the receiving, and a noun functioning in the semantic role of content, i.e., the item being given/received.
<br>
The grammar of natural languages specifies the requirements of which arguments to a verb must be present for a sentence to be grammatical and which arguments are optional.  This is illustrated, for example, in the following English sentences (ungrammatical sentences are preceded by an asterisk): 
<br><br>
3a)      Sam gave the girl a book.<br>
3b)      Sam gave a book.<br>
3c)       Sam gave.<br>
3d)      * Sam gave the girl.  (Intended meaning:  Sam gave something to the girl.)<br>
3e)      * Gave the girl a book.  (Intended meaning:  The girl was given a book.)<br>
3f)       * Gave the girl.  (Intended meaning:  The girl was given something.)<br>
3g)      * Gave a book.  (Intended meaning:  Someone gave a book.)<br>
3h)      * Gave.  (Intended meaning:  Someone did some giving, or Giving occurred).
<br><br>
In sentence (3a), all three arguments to the verb ‘gave’ are expressed, while in sentence (3b) the patient/recipient has been deleted.  Sentence (3c) deletes both the patient/recipient and the content argument.  In sentence (3d) however, when we try to delete the content argument of book while preserving the patient/recipient, the sentence requires syntactic restructuring into Sam gave [something] to the girl in order to remain grammatical (the asterisk * in front of the sentence indicates it is ungrammatical).  Likewise, sentences (3e), (3f), (3g) and (3h) are ungrammatical when we try to delete the agent, as well as either or both of the other two arguments as well, requiring paraphrasing to make the intended meaning grammatical).
<br>
Compare the above group of sentences containing the verb ‘gave’ with the sentences below featuring the verb ‘broke’:
<br><br>
4a)    Tim broke the window with a hammer.<br>
4b)    Tim broke the window.<br>
4c)    The hammer broke the window.<br>
4d)    The window broke.<br>
4e)    * The hammer broke.  (Intended meaning:  The hammer broke something.)<br>
4f)    * Tim broke.  (Intended meaning:  Tim broke something, or Tim did some breaking.)
<br><br>
Notice how sentence (3c) above, Sam gave, is grammatical, but the similarly structured sentence (4f) Tim broke is not.  Conversely, notice in comparing sentences (4a) and (4d) that the patient window is grammatical in both object and subject slots, but similarly placing the patient girl from sentence (3a) into subject slot gives the ungrammatical sentence *The girl gave (with intended meaning:  The girl was given something or Someone gave the girl something.)
<br>
Other examples of constraints on argument structure in English are illustrated as follows:
<br>
‘Bill cut the cake with a knife’ can be shortened to ‘Bill cut the cake’, but the syntactically identical ‘She put the book on the shelf’ cannot be shortened to *’She put the book’.
<br>
‘Treatment healed my wounds’ can delete its agent to give ‘My wounds healed’, but the similar ‘Treatment cured my wounds’ does not allow agent-deletion to *’My wounds cured’.
<br>
As can be seen, languages such as English are very haphazard in the various constraints on argument structure applied to individual verbs.  Sometimes it is possible to delete arguments but at other times doing so results in an ungrammatical sentence, even though a semantically equivalent paraphrase exists. New Ithkuil has no such constraints on its argument structure.  As long as a sentence makes sense semantically and the relationships between explicit or implied arguments and their verb can be determined or inferred, then the New Ithkuil sentence will be grammatically permissible.  This is possible because its nouns are marked for semantically-based case, as well as the fact that verbs are marked for Function, a category we discussed in Section 3.8 above.
<br>
The example sentences above illustrate that the deletion of implied arguments requires a listener/reader to infer the existence of those arguments required for the sentence to make sense semantically.  New Ithkuil, like natural languages, allows for such deletion of implied arguments.  However, if necessary to avoid ambiguity, or to explicitly indicate the status of such deleted arguments, the language provides an affix to delineate the role of arguments inferred by the listener.  This affix, the SIA Staus of Inferred Arguments affix is listed in Sec. 4.2.11 below.
        </div>
    </div>
</div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#case0intro" aria-expanded="false" aria-controls="case0intro">
        <p>Transrelative cases classify nouns in relation to an action.</p>
        </button>
        <div id="case0intro" class="accordion-collapse collapse">
            The Transrelative cases refer to nine cases used to identify nouns functioning as participants to a verb, what in Western grammatical terms would be referred to as “subjects” and “objects” and most likely marked as either nominative, accusative, or dative. It is these cases which more or less correspond to the semantic roles identified in Sec. 4.1 above. The nine transrelative cases are the thematic, instrumental, absolutive, affective, stimulative, effectuative, ergative, dative, and inducive.  Following are explanations of the function and usage of each case.
        </div>
    </div>
</div>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case0" value="case0"></td>
                    <th><label class="form-check-label" for="case0">Thematic</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase00" aria-expanded="false" aria-controls="acase00">
            A participant that does not undergo any change of state
            </button>
            <div id="acase00" class="accordion-collapse collapse">
                The thematic case is marked by the VC affix -a in Slot IX of a formative.  It indicates the (usually inanimate) party which is a participant to the verbal predicate where that participant does not undergo any tangible change of state.  Its semantic role is that of CONTENT, as described earlier.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case1" value="case1"></td>
                    <th><label class="form-check-label" for="case1">Instrumental</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase01" aria-expanded="false" aria-controls="acase01">
            A means through which an effect is implemented
            </button>
            <div id="acase01" class="accordion-collapse collapse">
                The instrumental case is marked by the VC affix -ä in Slot IX of a formative.  It indicates the entity acting as means utilized by an explicit or implicit agent to implement/carry out the effect/impact of an act/event.  Its semantic role is that of INSTRUMENT, as described earlier.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case2" value="case2"></td>
                    <th><label class="form-check-label" for="case2">Absolutive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase02" aria-expanded="false" aria-controls="acase02">
            The subject to which an event is done
            </button>
            <div id="acase02" class="accordion-collapse collapse">
                The absolutive case is marked by the VC affix -e in Slot IX of a formative.  It indicates the party that is the target of, or undergoes, the effect/impact or change of state as a result of a tangible act/event.  Its semantic role is that of PATIENT, as described earlier.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case3" value="case3"></td>
                    <th><label class="form-check-label" for="case3">Affective</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase03" aria-expanded="false" aria-controls="acase03">
            The subject that experiences some change to its own state
            </button>
            <div id="acase03" class="accordion-collapse collapse">
                The affective case is marked by the VC affix -i in Slot IX of a formative.  It indicates the party who undergoes an unwilled, affective experience, e.g., coughing, sneezing, feeling hot/cold, trembling, experiencing sensory input (tactile, olfactory, visual, aural, gustatory), proprioceptive states, psychological/emotional states, reflex reactions such as cringing, yawning, ducking, screaming in fright, etc.  Its semantic role is that of EXPERIENCER, as described earlier.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case4" value="case4"></td>
                    <th><label class="form-check-label" for="case4">Stimulative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase04" aria-expanded="false" aria-controls="acase04">
            The party that triggers an existential state on another party
            </button>
            <div id="acase04" class="accordion-collapse collapse">
                The stimulative case is marked by the VC affix -ëi in Slot IX of a formative.  It indicates the party/entity/idea/thought/situation or mental state which triggers an unwilled, affective response or is the trigger for an existential states with no tangibly affected patient, e.g., The hammer exemplifies toolship, The man possesses a cat, That book contains poems..  Its semantic role is that of STIMULUS, as described earlier.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case5" value="case5"></td>
                    <th><label class="form-check-label" for="case5">Effectuative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase05" aria-expanded="false" aria-controls="acase05">
            The party that enables an event to occur
            </button>
            <div id="acase05" class="accordion-collapse collapse">
                The effectuative case is marked by the VC affix -ö in Slot IX of a formative.  It indicates the party/force that initiates a chain of causal events or who induces another party to act as an agent.  Note that the exact nature of the enablement is specifiable via the ENB affix described in the Affixes document.  Its semantic role is that of ENABLER, as described earlier.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case6" value="case6"></td>
                    <th><label class="form-check-label" for="case6">Ergative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase06" aria-expanded="false" aria-controls="acase06">
            The agent that causes an event which changes the state of another party
            </button>
            <div id="acase06" class="accordion-collapse collapse">
                The ergative case is marked by the VC affix -o in Slot IX of a formative.  It indicates the animate party or inanimate force which initiates/causes an act/event which creates a tangible effect or change of state in a patient.  Its semantic role is that of AGENT or FORCE, as described earlier.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case7" value="case7"></td>
                    <th><label class="form-check-label" for="case7">Dative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase07" aria-expanded="false" aria-controls="acase07">
            The recipient of an action or item
            </button>
            <div id="acase07" class="accordion-collapse collapse">
                The dative case is marked by the VC affix -ü in Slot IX of a formative.  Its semantic role is that of RECIPIENT, as described earlier in Sec. 4.1.2, indicating the party which is the (intended) recipient of a verb of transference, transmission, or communication.  Examples:  Give the dog a bone, I’ll tell her your secret, The host introduced me to the guests.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case8" value="case8"></td>
                    <th><label class="form-check-label" for="case8">Inducive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase08" aria-expanded="false" aria-controls="acase08">
            A party that causes a change of state to itself
            </button>
            <div id="acase08" class="accordion-collapse collapse">
                The inducive case is marked by the VC affix -u in Slot IX of a formative.  Its semantic role is that of simultaneous AGENT and PATIENT, as described earlier in Sec. 4.1.1, indicating the patient who undergoes the tangible effect, impact, or change of state of an act/event initiated/caused by that self-same party. Examples: The boys run in the playground, We talked for hours, The couple eats dinner.
            </div>
        </div>
    </div>
</td>
                </tr>
            </table>
        <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#case1intro" aria-expanded="false" aria-controls="case1intro">
            <p>Apositive cases designate a state of possession, and classify the status of this possession.</p>
            </button>
            <div id="case1intro" class="accordion-collapse collapse">
                Those Western languages which have possessive cases usually have only one such case, often functioning in a vague and ambiguous way to show varying types of relationships between two nouns. For example, notice the differing relationships expressed by the possessive in the following English sentences:
<br><br>
the man’s hat = the hat belonging to him [alienable possession]<br>
the man’s house = the house he legally owns [proprietary responsibility]<br>
the man’s arm = part of his body [inalienable component]<br>
the man’s brother = the brother related to him [genetic relationship]<br>
the man’s happiness = he feels happy [affective experience]<br>
the man’s rescue = he was or will be rescued [target of others’ purpose]<br>
the man’s gift = the gift is for him [benefaction]<br>
the man’s gift = the gift is from him [source]<br>
the man’s world = the world in which he lives [inherent subjective association]<br>
the man’s team = the team he is associated with [interactive mutual association]<br>
the man’s story = the story about him [topical reference]<br>
the man’s painting = the picture he painted [creation/authorship]<br>
the man’s command = his being a commander [role or function]
<br><br>
In many instances, the English possessive is totally ambiguous, e.g., does ‘the man’s story’ mean the one he wrote or the one about him? Regarding ‘the man’s rescue,’ did the man do the rescuing or is he the one being rescued? Is ‘the man’s gift’ one he is giving or receiving?  New Ithkuil is more exact in specifying the nature of these relationships via case. Many of the above relationships are addressed by the nine Appositive cases and still others by the nine Associative cases presented in Sec. 4.4.
<br>
The Appositive cases make a distinction between alienable versus inalienable possession or attribution, as well as distinguishing whether the possession is inherent to the possessor or imposed or caused from without. These distinctions are explained below. Like Western languages (and unlike many American Indian and North Caucasian languages), the case marking is on the possessor noun, not the possessed. The nine Appositive cases are the possessive, proprietive, genitive, attributive, productive, interpretative, , originative, interdependent and partitive. Following are explanations of the function and usage of each case.
            </div>
        </div>
    </div>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case9" value="case9"></td>
                    <th><label class="form-check-label" for="case9">Possessive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase10" aria-expanded="false" aria-controls="acase10">
            The subject currently has possession of another noun, which can be terminated
            </button>
            <div id="acase10" class="accordion-collapse collapse">
                The possessive case is marked by the VC affix -ai in formative Slot IX.  The possessive is used to refer to a noun which has alienable (i.e., removable or severable) possession of another noun in the sense of having physical control or oversight of that noun, whether by chance circumstance or deliberate manipulation. The two nouns are not in any sense inherent parts of one another and the relationship between the two can be theoretically or actually terminated by an outside force or influence, or by decision of the possessor, usually by means of mere physical permanent separation of the possessor and possessed nouns. The possessive would be used to translate English phrases such as his coat (e.g., the one he is wearing, regardless of whether he owns it or not), the boy’s book (e.g., the one in his hand), Father’s chair (e.g., the one he happens to be sitting in, as in a restaurant).
<br><br>
‘father’s  chair’ [i.e., the one he’s sitting in]
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case10" value="case10"></td>
                    <th><label class="form-check-label" for="case10">Proprietive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase11" aria-expanded="false" aria-controls="acase11">
            The subject is the owner of another noun
            </button>
            <div id="acase11" class="accordion-collapse collapse">
                The proprietive case is marked by the VC affix -au in formative Slot IX.  The proprietive identifies a noun having alienable possession of another noun in the sense of quasi-permanent contextual control, ownership or oversight, whether by societal recognition, social convention, law, purchase or decree, which mere physical separation does not sever. The two nouns are not in any sense inherent parts of one another, however the relationship cannot be terminated except via an equally or more binding act, declaration, convention, law, process, etc. Using the same English examples used with the possessive above, we can analyze the connotative difference: his coat (i.e., the one he owns, regardless of whether he is wearing it or not), the boy’s book (e.g., the one he bought), Father’s chair (e.g., the one quasi-permanently assigned to him).
<br><br>
‘father’s  car’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case11" value="case11"></td>
                    <th><label class="form-check-label" for="case11">Genitive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase12" aria-expanded="false" aria-controls="acase12">
            The subject has interminable possession or association with another noun
            </button>
            <div id="acase12" class="accordion-collapse collapse">
                The genitive case is marked by the VC affix -ei in formative Slot IX.  The genitive is used to refer to a noun which has inalienable (i.e., unremovable, unseverable) possession of or association with another noun in the sense of having that noun as an inherent or intrinsic attribute, characteristic, physical part, or genetic (i.e., familial) bond, e.g., my hand, the building’s doors, the child’s father, the essence of that woman.
<br><br>
‘the skin of a peach’ ‘the clown’s face’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case12" value="case12"></td>
                    <th><label class="form-check-label" for="case12">Attributive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase13" aria-expanded="false" aria-controls="acase13">
            The subject is the experiencer of an effect
            </button>
            <div id="acase13" class="accordion-collapse collapse">
                The attributive case is marked by the the VC affix -eu in formative Slot IX.  The attributive is used to refer to a noun which inalienably experiences the effects of, or otherwise has an affective (see the affective case above) relationship with another noun, either as a temporary or permanent attribute, characteristic, or experience, whether physical or psychological, objective or subjective in nature. Examples: his pain, Mother’s guilt, the child’s cough, Dorothy’s mood, Davey’s happiness, the teacher’s stubbornness, my needs.
<br><br>
‘the child’s grief’ ‘the clown’s deviousness’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case13" value="case13"></td>
                    <th><label class="form-check-label" for="case13">Productive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase14" aria-expanded="false" aria-controls="acase14">
            The subject is the creator of another noun
            </button>
            <div id="acase14" class="accordion-collapse collapse">
                The productive case is marked by the the VC affix -ëu in formative Slot IX.  The productive identifies the creator, author or originator of another noun, e.g., the girl’s poem, the clowns’ plan, my statue (i.e., the one I sculpted).
<br><br>
‘mother’s writings’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case14" value="case14"></td>
                    <th><label class="form-check-label" for="case14">Interpretative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase15" aria-expanded="false" aria-controls="acase15">
            The subject is a filter through which another noun is subjectively interpreted
            </button>
            <div id="acase15" class="accordion-collapse collapse">
                The interpretative case is marked by the the VC affix -ou in Formative Slot IX.  The interpretative identifies a noun acting as the subjective interpretational context of another noun, that is the noun by or through which another noun is subjectively interpreted or described, as exemplified by the phrases Monet’s Paris, our world, life as seen/experienced by children.
<br><br>
‘the clown’s point of view’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case15" value="case15"></td>
                    <th><label class="form-check-label" for="case15">Originative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase16" aria-expanded="false" aria-controls="acase16">
            The subject is the source of another noun
            </button>
            <div id="acase16" class="accordion-collapse collapse">
                The ORIGINATIVE case is marked by the the VC affix -oi in formative Slot IX.  The ORIGINATIVE identifies a noun as being the literal or figurative source of another, or which is the native location, origin, or usual locational context for another. , e.g., the man’s story (i.e., the one he told), our gift (i.e., the one we are giving), water from the river, the fruit of the tree, Fix the kitchen sink! (i.e. the one found in the kitchen), Desert rocks are so beautiful (i.e., whether being spoken about rocks taken from the desert or rocks still present in the desert), Northern women are easy-going.
<br>
The originative should be distinguished from the ablative in Sec. 4.8.4 below, in that the ablative signifies position or path of motion away from, whereas the originative merely presents a locational context as a means of description or to distinguish the noun from an otherwise similar noun.
<br><br>
‘the fruit of a tree’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case16" value="case16"></td>
                    <th><label class="form-check-label" for="case16">Interdependent</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase17" aria-expanded="false" aria-controls="acase17">
            The subject is in a mutually dependant relationship with another noun
            </button>
            <div id="acase17" class="accordion-collapse collapse">
                The interdependent case is marked by the VC affix -iu in formative Slot IX.  The interdependent identifies a noun which has a coordinated, tandem, complementary or mutually dependent relationship with another. The relationship between the two nouns can be thought of as reciprocal in nature, i.e., each noun implies the other or needs the other to exist within its natural context, e.g., the students’ teacher, an army general, the blood in my veins, the driver of the truck, the nation’s leader, his team (i.e., the one on which he’s a member).  Note that this case does not imply a part-whole dependency as with the genitive case above, e.g., it would not be used to translate the book’s pages, or the leaves of a tree.
<br><br>
‘the blood in my veins’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case17" value="case17"></td>
                    <th><label class="form-check-label" for="case17">Partitive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase18" aria-expanded="false" aria-controls="acase18">
            The subject is quantified within another noun
            </button>
            <div id="acase18" class="accordion-collapse collapse">
                The partitive case is marked by the the VC affix -ui in formative Slot IX.  The partitive indicates a quantitative or content-to-container relationship between the two nouns, e.g., a cup of coffee, a box(ful) of books, a train(load) of refugees.
<br>
The partitive is also used to mark a noun qualified by a specific number, e.g., three boxes, two clowns, twenty words. This usage described in Sec. 13.4, where we will see that, in New Ithkuil, numbers are formatives (i.e., full nouns and verbs), not adjectives as in Western languages. Additionally, a noun qualified by a number is not pluralized. In other words, one does not say ‘three boxes,’ but rather “a trio of a box” or perhaps more eloquently, “a box trio.”
<br><br>
‘a busload of clowns’
            </div>
        </div>
    </div>
</td>
                </tr>
            </table>
        <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#case2intro" aria-expanded="false" aria-controls="acase2intro">
            <p>Associative cases designate nouns that desribe other nouns.</p>
            </button>
            <div id="case2intro" class="accordion-collapse collapse">
                The Associative cases refer to a group of nine cases which modify a formative to show that it has and adjectival relationship to another, usually adjacent formative. Most of these cases correspond to relationships in which, in English translation, we find two nouns together in apposition or as a compound noun, as in cat box, schoolbook, peace march, mountain man, etc., or joined by the word ‘of’ in a non-possessive relationship, e.g., dreams of youth, sounds of laughter, or as a modifier of a verbal phrase.  The nine Associative cases are the applicative, purposive, transmissive, deferential, contrastive, transpositive, commutative, comparative, and considerative.  Following are explanations of the function and usage of each case.
            </div>
        </div>
    </div>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case18" value="case18"></td>
                    <th><label class="form-check-label" for="case18">Applicative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase20" aria-expanded="false" aria-controls="acase20">
            The subject is the intended use of another noun
            </button>
            <div id="acase20" class="accordion-collapse collapse">
                The applicative case is marked by the VC affix -ia (or -uä if immediately preceded by -y-) in formative Slot IX.  The applicative identifies a noun which represents the purpose for which another noun is to be utilized in a given instance. As such, it usually translates English ‘for’ when meaning ‘for the temporary or incidental use/purpose of.’ Examples of usage would be a cup for coffee (i.e., a cup being used incidentally to hold coffee), a box for tools (i.e., the box is only temporarily being used to hold tools), a room for changing. Note that the use of the applicative can extend to usages beyond English ‘for,’ as in a “weapon” cat = ‘a cat used as a weapon,’ or a “projectile” book = ‘a book used as a projectile.’
<br><br>
‘a cat for use as a projectile weapon’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case19" value="case19"></td>
                    <th><label class="form-check-label" for="case19">Purposive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase21" aria-expanded="false" aria-controls="acase21">
            The subject is the general use of another noun
            </button>
            <div id="acase21" class="accordion-collapse collapse">
                The purposive case is marked by the VC affix -ie- (or -uë if immediately preceded by -y-) in formative Slot IX.  The purposive identifies a noun which characterizes or defines the purpose of, or reason for, another noun. The purposive is subtly distinct from the applicative above, in that the latter names the actual use to which a noun is put on a given occasion or in given context, whereas the purposive defines another noun’s dedicated function or primary reason for being, outside of any contextual instance, i.e., what the noun is used for all the time (or at least its intended use). It generally translates English ‘as,’ ‘of’ or ‘for’ when meaning ‘for the purpose of’ or alternately an English noun-noun expression or a compound noun. Examples of usage would be a coffee cup, a toolbox, a litter box, a trashcan.
<br><br>
‘a trashcan / a garbage bin’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case20" value="case20"></td>
                    <th><label class="form-check-label" for="case20">Transmissive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase22" aria-expanded="false" aria-controls="acase22">
            The subject for whom another noun is intended to be the benefit or detriment
            </button>
            <div id="acase22" class="accordion-collapse collapse">
                The transmissive case is marked by the VC affix -io- (or -üä if immediately preceded by -y-) in formative Slot IX.  The transmissive identifies a noun for whose sake or benefit an action or event occurs or is done or the party to whose detriment an action or event occurs.  As such, the transmissive is similar to the dative, except that the transmissive implies a strong emphasis on the fact that the noun is more than simply the recipient or target of a dative action, but rather either benefits or is affected detrimentally in a tangible or consequential way from the action or event.  It is usually translated by English ‘for’ in the sense of ‘for the sake (i.e., benefit) of.’  Examples of usage are a toy for the children, We threw him a party, Go to the teachers’ lounge, I’ll be inspecting the prisoners’ cells.
<br><br>
‘a drink for the child’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case21" value="case21"></td>
                    <th><label class="form-check-label" for="case21">Deferential</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase23" aria-expanded="false" aria-controls="acase23">
            The subject for whom something is done in deference towards
            </button>
            <div id="acase23" class="accordion-collapse collapse">
                The deferential case is marked by the VC affix -iö- (or -üë if immediately preceded by -y-) in formative Slot IX.  The deferential translates the English phrases ‘out of respect for,’ ‘for the sake of,’ or ‘in deference toward,’ identifying the noun to which deference is paid within the context for an act, condition, or event. Examples of usage would be He remained silent for her sake, They went on with the ceremony out of respect for the families, They dressed in robes because of tradition.
<br><br>
‘out of respect for tradition’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case22" value="case22"></td>
                    <th><label class="form-check-label" for="case22">Contrastive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase24" aria-expanded="false" aria-controls="acase24">
            The subject is the expected subject to be used in the described scene, but is replaced by another noun
            </button>
            <div id="acase24" class="accordion-collapse collapse">
                The contrastive case is marked by the VC affix -eë in formative Slot IX.  The contrastive identifies a noun which has been replaced by another or for which another noun has been substituted.  This is translatable by the English phrases ‘instead of’ or ‘rather than’ or ‘as opposed to,’ or specialized uses of ‘not,’ e.g., Instead of rain, it snowed; They hired her as a cook, as opposed to a maid; I prefer peas to carrots; Rather than marigolds, let’s buy carnations; That's sugar, not salt.
<br><br>
‘It’s sugar, not salt.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case23" value="case23"></td>
                    <th><label class="form-check-label" for="case23">Transpositive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase25" aria-expanded="false" aria-controls="acase25">
            Something is done by another noun in place of the subject doing it
            </button>
            <div id="acase25" class="accordion-collapse collapse">
                The transpositive case is marked by the VC affix -uö (or -öë if immediately preceded by -w-) in formative Slot IX.  The transpositive implies substitution of one noun for another.  It translates English ‘for’ in the sense of ‘on behalf of,’ ‘in place of,’ or ‘instead of’ (i.e., ‘as a substitution for’).  Examples of usage are The boss made the speech for me, She went up into the attic for her brother (i.e., so he wouldn’t have to).
<br><br>
‘The clown is substituting methane for oxygen.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case24" value="case24"></td>
                    <th><label class="form-check-label" for="case24">Commutative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase26" aria-expanded="false" aria-controls="acase26">
            The subject is recieved in exchange for something else
            </button>
            <div id="acase26" class="accordion-collapse collapse">
                The commutative case is marked by the VC affix -uo (or -öä if immediately preceded by -w-) in formative Slot IX.  The commutative translates English ‘for’ in the sense of ‘in exchange for’ as in You paid too much money for that dress, She kills for thrills.
<br><br>
‘The parents paid for the child’s clown lessons.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case25" value="case25"></td>
                    <th><label class="form-check-label" for="case25">Comparitive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase27" aria-expanded="false" aria-controls="acase27">
            The subject acts in a certain way that is different than other nouns
            </button>
            <div id="acase27" class="accordion-collapse collapse">
                The comparative case is marked by the VC affix -ue (or -ië if immediately preceded by -w-) in formative Slot IX.  The comparative identifies a noun being compared to another.  It translates such expressions as ‘as compared to,’ or certain usages of ‘versus’ or ‘as opposed to.’  It is similar to the contrastive case (see Section 4.4.5 above), except that it does not carry the sense of opposition, joint exclusivity, or either-or binary substitution of the contrastive, but rather merely comparison/choice/preference from various options or along a spectrum or scale. With verbal case-frames (see Sec. 6.2) it would translate as ‘whereas’ or ‘while’ (in its synonymous usage to ‘whereas’).  Examples are She chose the red one as opposed to the others, Sam drives a van versus Joe, who prefers a truck.
<br><br>
‘Sugar is sweet compared to salt.’
<br><br>
Note that the comparative case is also used with the morphological category of Level, discussed in Sec. 5.5.
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case26" value="case26"></td>
                    <th><label class="form-check-label" for="case26">Considerative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase28" aria-expanded="false" aria-controls="acase28">
            The subject is attributed a given view
            </button>
            <div id="acase28" class="accordion-collapse collapse">
                The considerative case is marked by the VC affix -ua (or -iä if immediately preceded by -w-) in formative Slot IX.  It translates English terms such as ‘according to,’ ‘in the opinion of.’ Examples of usage would be In my opinion he’s a coward; According to our teacher, humans are descended from apes.
<br><br>
‘according to the teacher’
            </div>
        </div>
    </div>
</td>
                </tr>
            </table>
        <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#case3intro" aria-expanded="false" aria-controls="acase3intro">
            <p>Adverbial cases mark nouns that act as adverbs to other words.</p>
            </button>
            <div id="case3intro" class="accordion-collapse collapse">
                Similar the Associative cases above, the Adverbial cases are a group of nine cases which modify a formative to show it has an adverbial relationship to  another, usually adjacent formative.  The nine Adverbial cases are the functive, transformative, classificative, resultative, consumptive, concessive, aversive, conversive, and situative.
            </div>
        </div>
    </div>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case27" value="case27"></td>
                    <th><label class="form-check-label" for="case27">Functive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase30" aria-expanded="false" aria-controls="acase30">
            The subject characterizes the manner in which an action is performed
            </button>
            <div id="acase30" class="accordion-collapse collapse">
                The functive case is marked by the VC affix -ao in formative Slot IX.  It functions similarly to English adverbs ending in -ly or the adverbial use of with, identifying the manner in which an action, event, or state occurs or exists. More exactly, it identifies a noun used to characterize the manner of the act, state, or event, translatable most accurately by the phrase ‘in a manner characterized by….’ Examples would be: She dances gracefully (i.e., in a manner characterized by grace), The boys ate with gusto, That clown is speaking nonsense, Father speaks with such fortitude.    
<br><br>
‘The clown speaks most assuredly.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case28" value="case28"></td>
                    <th><label class="form-check-label" for="case28">Transformative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase31" aria-expanded="false" aria-controls="acase31">
            The subject is the end state of another object after a process
            </button>
            <div id="acase31" class="accordion-collapse collapse">
                The transformative case is marked by the VC affix -aö in formative Slot IX. The transformative identifies the outcome or final state of a process, often translatable by ‘to,’ ‘until,’ or ‘into’ in the sense of reaching a final state after having undergone some transformation. Example usages would be The house burned to ashes, The clown reached a state of tranquility, The clowns will turn our children into slaves, Her father drank himself to death.
<br><br>
‘The parents paid for the child’s clown lessons.’   [literally:  ‘the parents paid for lessons-for-becoming-a-clown for the child’]
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case29" value="case29"></td>
                    <th><label class="form-check-label" for="case29">Classificative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase32" aria-expanded="false" aria-controls="acase32">
            The subject is a manner in which arranging is peformed
            </button>
            <div id="acase32" class="accordion-collapse collapse">
                The classificative case is marked by the VC affix -eo. The classificative identifies a noun as a basis for arranging, sorting, classifying, or counting, translating various English prepositions and phrases used for this purpose. Example of usage are Place them in groups of three, The workers arranged the tables in rows, He lay down lengthwise, Can you count by fives?, I will sort them by color.
<br>
The classificative is also used to identify a noun considered in consecutively recurring increments as a means of describing the manner of an event.  Examples: The fertilizer factory keeps rolling them out, bag upon bag; Patient by patient, the nurse administered injections; One bomb after another fell on the city.  When used with time periods, however, it is more usual to utilize the selective case (see Sec. 4.7.5), however classificative can be used instead to emphasize the repetitive nature of an event.  Examples would be Month by month, their departure crept closer; Year after year, I see more and more clowns; Day in, day out, he’s always working.
<br><br>
‘lengthwise’ ‘The clowns will corrupt child after child.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case30" value="case30"></td>
                    <th><label class="form-check-label" for="case30">Resultative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase33" aria-expanded="false" aria-controls="acase33">
            The subject is the result of a prior state or action
            </button>
            <div id="acase33" class="accordion-collapse collapse">
                The resultative case is marked by the Vc affix -eö. The resultative identifies a result or consequence, usually translatable utilizing a clause-like structure in English.  Examples:  He smoked since his teenage years, hence his early death;  The girl has studied for years, making her an expert,  Clowns have secretly infiltrated our schools, the consequence being our corrupt children;  The team made several errors during the game, resulting in a loss.
<br><br>
‘resulting in (an act of) blackmail’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case31" value="case31"></td>
                    <th><label class="form-check-label" for="case31">Consumptive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase34" aria-expanded="false" aria-controls="acase34">
            The subject is a consumed resource used in an action
            </button>
            <div id="acase34" class="accordion-collapse collapse">
                The consumptive case is marked by the Vc affix -oë. The consumptive identifies the resource consumed or used (up) as a result of, or as a concurrent part of a process.  Examples:  She cooks with tomatoes,  The clown fed her an apple,  He reads by candle(light).
<br><br>
‘Mother cooks seafood with wine.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case32" value="case32"></td>
                    <th><label class="form-check-label" for="case32">Concessive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase35" aria-expanded="false" aria-controls="acase35">
            An action happened despite the existence of this subject
            </button>
            <div id="acase35" class="accordion-collapse collapse">
                The concessive case is marked by the Vc affix -öe.  The concessive case identifies a noun, situation, or circumstance which gives rise to an expectation of a certain result which, in fact, does not occur. This can be translated by various English prepositions, conjunctions, or phrases such as ‘despite,’ ‘in spite of,’ ‘notwithstanding,’ ‘although,’ ‘regardless of,’ ‘no matter what,’ etc. Examples of usage: In spite of his stupidity, he passed the test; The law notwithstanding, I will stand my ground; No matter how ignorant (they may be), they are welcome, Although foreigners, we will let them attend the meeting.
<br><br>
‘in spite of that (act of) embezzlement’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case33" value="case33"></td>
                    <th><label class="form-check-label" for="case33">Aversive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase36" aria-expanded="false" aria-controls="acase36">
            An action happened to avoid the subject
            </button>
            <div id="acase36" class="accordion-collapse collapse">
                The aversive case is marked by the Vc affix -oe. The aversive identifies a noun as a source or object of fear and/or avoidance. With nouns, it translates expressions such as ‘for fear of,’ ‘in order to avoid,’ or ‘in avoidance of.’ With verb phrases (i.e., case-frames; see Sec. 6.2) , it would translate English ‘lest.’ Examples of usage are She finished her plate for fear of my wrath, I traveled by night to avoid the sun.
<br><br>
‘I engage in drinking contests out of fear of sobriety.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case34" value="case34"></td>
                    <th><label class="form-check-label" for="case34">Conversive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase37" aria-expanded="false" aria-controls="acase37">
            The subject is the exception to a statement
            </button>
            <div id="acase37" class="accordion-collapse collapse">
                The conversive case is marked by the Vc affix -öa. The conversive is used in conjunction with hypothetical or potential contexts to identify a hypothetical exception to a potential outcome or an actual circumstance which alters or has altered a potential outcome. This translates two different ways into English. Where it indicates an exception to a hypothetical situation, it is translated by the conjunction ‘unless’ in verbal contexts, and by the preposition ‘without’ for nouns. If applied to a real or actual situation, it is translatable by such expressions as ‘except for’, ‘but for,’ ‘if not for,’ ‘if it wasn’t for,’ or ‘if it wasn’t on account of.’ Example of usage: She loves everybody except clowns; Without peace, this society is doomed; If not for the rain, we would have had a good time;  All animals are vermin except cats;  He’ll eat anything but (not) spinach.
<br><br>
‘Everything was removed except the cat.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case35" value="case35"></td>
                    <th><label class="form-check-label" for="case35">Situative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase38" aria-expanded="false" aria-controls="acase38">
            The subject is a contextual cause for a given state
            </button>
            <div id="acase38" class="accordion-collapse collapse">
                The situative case is marked by the Vc affix -oa.  The situative identifies a noun as the background context for a clause without implying a direct causative relationship between the background context and the act, condition, or event which occurs. It is translatable into English by various circumlocutions, as shown in the following examples:  Because of war, our planet will never be able to join the Federation; Given the presence of clowns, we must accept the corruption of our children; Using my plan, we will defeat the enemy.
<br><br>
‘The child is angry because of the clown.’ [e.g., because of the clown’s presence/existence, not because of anything the clown directly did to the child]
            </div>
        </div>
    </div>
</td>
                </tr>
            </table>
        <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#case4intro" aria-expanded="false" aria-controls="acase4intro">
            <p>Relational cases demonstrate a reltionship to other words.</p>
            </button>
            <div id="case4intro" class="accordion-collapse collapse">
                The Relational cases are yet another group of eight cases which modify a formative to show it has an particular relationship to  another, usually adjacent formative. 
                <br>
                The eight Relational cases are the pertinential, descriptive, correlative, resultative, compositive, comitative, utilitative, predicative, and relative.
            </div>
        </div>
    </div>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case36" value="case36"></td>
                    <th><label class="form-check-label" for="case36">Pertinential</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase40" aria-expanded="false" aria-controls="acase40">
            A given word concerns the subject
            </button>
            <div id="acase40" class="accordion-collapse collapse">
                The pertinential case is marked by the VC affix -a’ (realized as -a’a) in formative Slot IX.  It identifies a formative functioning as the general referent of the verb, translating such English terms as ‘about,’ ‘regarding,’ ‘concerning,’ ‘in regard to,’ ‘in reference to,’ ‘pertaining to,’ or ‘as for.’ Examples of use would be a song of love; As for those books, burn them!; Let’s talk about clowns; His attitude toward women.
<br><br>
‘a song about some shellfish’ ‘Let’s discuss science.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case37" value="case37"></td>
                    <th><label class="form-check-label" for="case37">Descriptive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase41" aria-expanded="false" aria-controls="acase41">
            The subject characterizes another word
            </button>
            <div id="acase41" class="accordion-collapse collapse">
                The descriptive case is marked by the VC affix -ä’ (realized as -ä’ä) in formative Slot IX.  It identifies a formative as describing another formative in an adjectival manner, translatable as ‘characterised/describable as being like’, ‘characterized/describable as having the quality/qualities of’.  Examples:  That clown has an evil face, She is clearly a sickly child.
<br><br>
‘a stupid person’ ‘a peaceful place’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case38" value="case38"></td>
                    <th><label class="form-check-label" for="case38">Correlative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase42" aria-expanded="false" aria-controls="acase42">
            The subject correlates with another word
            </button>
            <div id="acase42" class="accordion-collapse collapse">
                The correlative case is marked by the VC affix -e’ (realized as -e’e) in formative Slot IX.  It indicates an abstract general relationship, association, or conjunction between one formative and another, including subjective, contextual, metaphorical, or symbolic associations. It translates general phrases such as ‘relative to,’ ‘in relation to,’ ‘in correlation with,’ ‘in association with,’ e.g., career goals, the soup of the day, the direction of that road, The elapsed time relative to the distance determines the winner, Our next topic is sex and/in art (i.e., the relationship between art and sex).
<br><br>
‘ objects lying in the direction of the road’ ‘sex in art’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case39" value="case39"></td>
                    <th><label class="form-check-label" for="case39">Compositive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase43" aria-expanded="false" aria-controls="acase43">
            Another word is composed of the subject
            </button>
            <div id="acase43" class="accordion-collapse collapse">
                The compositive case is marked by the VC affix -i’ (realized as -i’i) in formative Slot IX.  It identifies a formative as being the literal or figurative substance or component(s) of which another is made, composed, formed, built or comprised. Example of usage would be That statue was carved out of marble, She owns three gold(en) coins, We were caught in a web of lies, I use a wooden ladder, It was a house of cards, Three suits comprise his wardrobe, Joe detests styrofoam cups.
<br>
‘things made of plastic’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case40" value="case40"></td>
                    <th><label class="form-check-label" for="case40">Comitative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase44" aria-expanded="false" aria-controls="acase44">
            The subject accompanies another word
            </button>
            <div id="acase44" class="accordion-collapse collapse">
                The comitative case is marked by the VC affix  -ëi’ (realized as -ë’i) in formative Slot IX.  It identifies a formative that accompanies another, translatable as ‘(along) with’.  My father was walking with a loaf of bread; The clown walked to the party with the dog (i.e., signifying mere accompaniment, not the dog necessarily walked as well [the clown could have carried it] ); I’m with the brigade (i.e., I have merely accompanied them but am not necessarily a member);  She played a game with her sister (i.e., signifying they participated in the same game, not necessarily as competitors), a pedestrian with an umbrella (i.e.,carrying it but not using it).
<br>
When used with parallel or complementary valence (see Secs. 5.1.2 and 5.1.5), it signifies that the formative is being used in the same (or a complementary) way or is undergoing the same (or a complementary) activity as the other formative it is associated with.  A more exact translation of such usage would be ‘in conjunction with’.  Examples:  The clown walked to the party with the child (i.e., the child walked as well alongside);  I’m with the brigade (i.e., I am a member); She played a game with her sister (i.e., competing against her).
<br><br>
‘a man with a hat’ [carrying it, not wearing it]
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case41" value="case41"></td>
                    <th><label class="form-check-label" for="case41">Utilitative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase45" aria-expanded="false" aria-controls="acase45">
            The subject is being used by another word
            </button>
            <div id="acase45" class="accordion-collapse collapse">
                The utilitative case is marked by the VC affix -ö’ (realized as -ö’ö) in formative Slot IX.  It identifies a formative in the process of being used while some other activity or state is in progress.  It does not imply the INSTRUMENT of an act as does the instrumental case.  Examples:  the gun-wielding man, a pedestrian with an umbrella (i.e.,with it open and using it), a girl with a backpack (i.e., wearing it on her back).
<br><br>
‘a man wearing a hat’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case42" value="case42"></td>
                    <th><label class="form-check-label" for="case42">Predicative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase46" aria-expanded="false" aria-controls="acase46">
            Another word depends upon the subject
            </button>
            <div id="acase46" class="accordion-collapse collapse">
                The predicative case is marked by the VC affix -o’ (realized as -o’o) in formative Slot IX.  It identifies the non-causal basis, foundation, sustenance (literally or figuratively), or required existential condition for another noun or clause, translatable by the phrases ‘based (up)on,’ ‘dependent (up)on’ or ‘relying on.’ Examples of use are a book dependent on a publisher, a man relying on charity, laws based in reason, success supported by corruption.
<br><br>
‘laws based in reason’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case43" value="case43"></td>
                    <th><label class="form-check-label" for="case43">Relative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase47" aria-expanded="false" aria-controls="acase47">
            The subject is relative to another word
            </button>
            <div id="acase47" class="accordion-collapse collapse">
                The relative case is marked by the VC affix -u’ (realized as -u’u) in formative Slot IX.  It identifies a formative as constituting a relative clause associated with the preceding formative (or whatever formative is indicated by the DCD affix [see the Affixes document] as being the head of the relative clause).
<br><br>
‘a clown who cheats’
            </div>
        </div>
    </div>
</td>
                </tr>
            </table>
            <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#case5intro" aria-expanded="false" aria-controls="acase5intro">
            <p>Affinitive cases act as miscillaneous descriptors.</p>
            </button>
            <div id="case5intro" class="accordion-collapse collapse">
                These are a group of eight miscellaneous cases which translate various adjectival or adverbial phrases.  The eight Affinitive cases are activative, assimilative, essive, terminative, selective, conformative, dependent, and vocative.
            </div>
        </div>
    </div>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case44" value="case44"></td>
                    <th><label class="form-check-label" for="case44">Activative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase50" aria-expanded="false" aria-controls="acase50">
            The subject experiences a state of want
            </button>
            <div id="acase50" class="accordion-collapse collapse">
                The activative case is marked by the VC affix -ai’ (realized as -a’i) in formative Slot IX.  It identifies the experiencer of a modal state, such as obligation, necessity, desire, hope, expectation, wishing, being able to, etc. functioning as the “subject” of a modal(ized) verb governing a hypothetical state (i.e., what is wanted, needed, expected, able to be done, etc.).  Mr. Atoz wants peace; I expect justice;  We clowns need passengers for our spaceship, uh, I mean circus tent.
<br><br>
‘I think even clowns need love.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case45" value="case45"></td>
                    <th><label class="form-check-label" for="case45">Assimilative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase51" aria-expanded="false" aria-controls="acase51">
            The subject is compared to something which it is not
            </button>
            <div id="acase51" class="accordion-collapse collapse">
                The assimilative case is marked by the VC affix -au’ (realized as -a’u) in formative Slot IX.  It identifies a formative used as a context for analogy or metaphorical comparison to another formative; translatable as ‘as/like’ meaning ‘as if (it were) X’ in the sense of comparison or analogy between one thing and another that it is not, e.g., She sings like a bird, ;  Treat her as/like a princess (= as if she were a princess), He talks like a child (even though he’s an adult).
<br><br>
‘You talk like a child.’  [even though you are not a child]
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case46" value="case46"></td>
                    <th><label class="form-check-label" for="case46">Essive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase52" aria-expanded="false" aria-controls="acase52">
            The subject is compared to something which it is
            </button>
            <div id="acase52" class="accordion-collapse collapse">
                The essive case is marked by the VC affix -ei’ (realized as -e’i) in formative Slot IX.  It identifies the role or name by which an entity is known or contextually identified. It translates English ‘as/like’ in the sense of naming or reference to the an entity’s functional identity, e.g., They called him a clown, The woman entered the club as an equal of any man, We consider you our only hope, Treat her as/like a princess (because she is one), He talks like a child (because he is a child).
<br><br>
‘You talk like a child.’  [because you are one]
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case47" value="case47"></td>
                    <th><label class="form-check-label" for="case47">Terminative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase53" aria-expanded="false" aria-controls="acase53">
            The subject is the goal of an action
            </button>
            <div id="acase53" class="accordion-collapse collapse">
                The terminative case is marked by the VC affix -eu’ (realized as -e’u) in formative Slot IX.  It identifies a formative as being the goal of an act/event, e.g., We seek a new planet; a desire to see his homeland; an academy for (making) champions.
<br><br>
‘We’re hunting deer.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case48" value="case48"></td>
                    <th><label class="form-check-label" for="case48">Selective</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase54" aria-expanded="false" aria-controls="acase54">
            The subject is a characteristic by which an action repeats
            </button>
            <div id="acase54" class="accordion-collapse collapse">
                The selective case is marked by the VC affix -ëu’ (realized as -ë’u) in formative Slot IX.  It identifies a contextually recurring time-period, as well as a string of recurring entities, e.g., I visit him every three days; Each year, I travel to the Clown Planet; He works nights; By day, she is an artisan; The clowns visit us on Sundays; ...every third book; ...every green one.  Note that if one whishes to particularly emphasize the repetitive nature of an event, the classificative can be used instead (see Sec. 4.5.3 above).
<br><br>
‘every third person’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case49" value="case49"></td>
                    <th><label class="form-check-label" for="case49">Conformative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase55" aria-expanded="false" aria-controls="acase55">
            An action is done in conformance with the subject
            </button>
            <div id="acase55" class="accordion-collapse collapse">
                The conformative case is marked by the VC affix -ou’ (realized as -o’u) in formative Slot IX.  It identifies the entity pursuant to which, as per which, or in conformance with which, another entity is, or an act/event occurs.  Examples:  He’s leaving town as per orders from the court; You were arrested pursuant to law; I acted in conformance with your expectations.
<br><br>
‘Under the law, you must obey.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case50" value="case50"></td>
                    <th><label class="form-check-label" for="case50">Dependent</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase56" aria-expanded="false" aria-controls="acase56">
            An event will only occur if the the subject occurs
            </button>
            <div id="acase56" class="accordion-collapse collapse">
                The dependent case is marked by the VC affix -oi’ (realized as -o’i) in formative Slot IX.  It identifies a formative as being the basis of a dependency phrase on which another formative or phrase acts as the contingency, translatable as ‘...if the circumstances regarding X are such to allow/warrant it’ where the final “it” refers to the original contingency noun/phrase whose existence/occurrence is (at least in part) determined by or contingent upon the dependency phrase.
<br><br>
‘The child will probably only come to the party if there’s a clown there.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case51" value="case51"></td>
                    <th><label class="form-check-label" for="case51">Vocative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase57" aria-expanded="false" aria-controls="acase57">
            The subject is being addressed
            </button>
            <div id="acase57" class="accordion-collapse collapse">
                The vocative case is marked by the VC affix -ui’ (realized as -u’i) in formative Slot IX.  It identifies a noun being used in direct address.  Examples:  “Mr. Atoz!”, “Hey, clown!”     
<br><br>
‘Hey, clown!’ ‘Children, walk away from the clown car!’
            </div>
        </div>
    </div>
</td>
                </tr>
            </table>
        <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#case6intro" aria-expanded="false" aria-controls="acase6intro">
            <p>Spatio-Temporal cases of the first group refer to positions in space, although they can be used metaphorically in temporal senses.</p>
            </button>
            <div id="case6intro" class="accordion-collapse collapse">
                This group of eight cases are used to identify contexts relating to spatial location, although in many cases they can also be used metaphorically in temporal, rather than spatial contexts.  The eight cases are locative, attendant, allative, ablative, orientative, interrelative, intrative, and navigative. 
            </div>
        </div>
    </div>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case52" value="case52"></td>
                    <th><label class="form-check-label" for="case52">Locative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase60" aria-expanded="false" aria-controls="acase60">
            Something is situated or occurs in the subject
            </button>
            <div id="acase60" class="accordion-collapse collapse">
                The locative case is marked by the VC affix -ia’ (realized as -i’a) in formative Slot IX.  It identifies the location where something is situated or occurs; ‘at / in / on / by ’.  Examples:  The children are in/at the clown’s tent;  Hortense is by the guillotine; Place the four glowing nodules on the floor; My uncle is on that plane.
<br><br>
‘at the entrance’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case53" value="case53"></td>
                    <th><label class="form-check-label" for="case53">Attendant</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase61" aria-expanded="false" aria-controls="acase61">
            Something happens in the presence of the subject
            </button>
            <div id="acase61" class="accordion-collapse collapse">
                The attendant case is marked by the VC affix -ie’ (realized as -i’e) in formative Slot IX.  It functions as a variant of the locative case, to indicate in whose presence something occurs/takes place/is situated.  However, such a function has implications allowing the attendant case to identify a vague or externally determined non-causal (and potentially causal) relationship to the event/state/act/occurrence/situation in question.  The party marked by attendant case becomes relevant to or involved in a situation, however, the manner of this involvement/relevancy is vague, undefined, or left to the imagination/speculation of the addressee.
<br>
The rationale behind such an interpretation of the attendant case is that the party in whose presence something occurs, if animate, implicitly becomes a witness to the occurrence.  Being a witness furthermore implies that the party experiences some effect or consequence of what has taken place in their presence.  Such an effect/consequence may be nothing more than maintaining a visual memory of what has occurred, but on the other hand, may result in initiating a responsive action by the witnessing party (i.e., a consequent causal act).  Even inanimate entities marked for attendant case can potentially become involved in the state/act/event/situation to the point of causal consequences.  For example, if a fire takes place “in the presence of” a box of fireworks, the implied consequence is obvious.
<br>
The following examples illustrate how the attendant is used to imply contexts of involvement and consequence:
<br><br><table><tr><td>
[with second party in dative case:]
<br>
‘She shouts “fire!” to John’
</td><td>
[with second party in attendant case:]
<br>
‘She shouts “fire!” in John’s presence’ / ‘She shouts “fire!” with John nearby’ (thus causing John to do something, e.g., run for a fire extinguisher, run out of the building, etc.)
</td></tr><tr><td> <br> </td><td> <br> </td></tr><tr><td>
[with second party in comitative case:]
<br>
‘She is playing a game with the child.’
</td><td>
[with second party in attendant case:]
<br>
‘She is playing a game [with someone] while the child watches/while the child sits nearby/in the child’s presence.’
</td></tr></table>
Also, for sentences where the semantic role of the external head of a relative clause is left unstated (as in the left-hand sentence below), the implied case would be attendant.  Thus, the two sentences below are semantically equivalent.
<br><br><table><tr><td>
[with semantic role of the head of a relative clause implied:]
<br>
‘I see the child who is talking with the clowns.’
</td><td>
[with the head of a relative clause marked by attendant case:]
<br>
‘I see the child who is talking with the clowns.’
</td></tr></table>
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case54" value="case54"></td>
                    <th><label class="form-check-label" for="case54">Allative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase62" aria-expanded="false" aria-controls="acase62">
            The subject is the target towards which an action is occuring
            </button>
            <div id="acase62" class="accordion-collapse collapse">
                The allative case is marked by the VC affix -io’ (realized as -i’o) in formative Slot IX.  It identifies the entity toward which another entity is moving/approaching, translating English ‘to/toward’.  Examples:  Go to the window;  The children were seen headed toward the clown encampment.
<br><br>
‘to(ward) the mountain’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case55" value="case55"></td>
                    <th><label class="form-check-label" for="case55">Ablative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase63" aria-expanded="false" aria-controls="acase63">
            The subject is the origin from which an action is receding
            </button>
            <div id="acase63" class="accordion-collapse collapse">
                The ablative case is marked by the VC affix -iö’ (realized as -i’ö) in formative Slot IX.  It identifies the entity away from which another entity is moving/receding.   It translates English ‘(away) from’.  Examples:  The children were seen coming from the clown car;  Move away from the window;  I’ve just come from the store.
<br><br>
‘Children, walk away from the clown car!’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case56" value="case56"></td>
                    <th><label class="form-check-label" for="case56">Orientative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase64" aria-expanded="false" aria-controls="acase64">
            The subject is the face towards which an action occurs
            </button>
            <div id="acase64" class="accordion-collapse collapse">
                The orientative case is marked by the VC affix -eë’ (realized as -e’ë) in formative Slot IX.  It identifies the entity (often a body part or sub-component) which serves as the “face” or surface or “front” or “head” of an entity in terms of external communication or interaction, or which serves as the forward “end” of a spatially orientated axis aligned to a vector of motion in terms of directional movement.  Examples:  He turned his body (to face) frontward;  Clowns like to teach children to walk backward(s); The car suddenly veered sideways.
<br><br>
‘They say crabs walk sideways.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case57" value="case57"></td>
                    <th><label class="form-check-label" for="case57">Interrelative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase65" aria-expanded="false" aria-controls="acase65">
            Something happens in a location defined through spatial relation to the subject
            </button>
            <div id="acase65" class="accordion-collapse collapse">
                The interrelative case is marked by the VC affix -uö’ (realized as -u’ö) in formative Slot IX.  It identifies the directional/temporal orientation or position of an entity relative to another, i.e., a noun relative to whose position in space or time another noun is being described for purposes of spatial/temporal orientation, e.g., He turned his back on me, It lies just west of the house, Tell me when the parade starts relative to my arrival.
<br><br>
‘How long has it been since the clowns’ arrival?’  [focus on the temporal relationship between the elapsed period of time and the point in time when the clowns arrived; compare this example to the one immediately below]
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case58" value="case58"></td>
                    <th><label class="form-check-label" for="case58">Intrative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase66" aria-expanded="false" aria-controls="acase66">
            The subject is the boundary to an action
            </button>
            <div id="acase66" class="accordion-collapse collapse">
                The intrative case is marked by the VC affix -uo’ (realized as) -u’o in formative Slot IX.  It identifies a formative as being the spatio-temporal boundary point of a span or volume of space or a period of time, i.e, either the starting point or the ending point of a span of time or space.  English translations include: ‘as of ’ / ‘since ’  /‘until ’; for spatial contexts, translates as ‘as far as’, ‘up to’, or ‘between here and there’).  Examples:  He’s been sad since the (end of the) war;  As of noon today, we are no longer accepting applications for clown school; Tickets for a ride to the Clown Planet are available until noon tomorrow; The new lawn stretches up to the back fence; Walk in the area between the flower beds, The train goes as far as Los Angeles.
<br><br>
‘How long has it been since the clowns’ arrival?’  [focus on the juxtaposition between one temporal context and another adjacent to it]
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case59" value="case59"></td>
                    <th><label class="form-check-label" for="case59">Navigative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase67" aria-expanded="false" aria-controls="acase67">
            An action occurs along the subject
            </button>
            <div id="acase67" class="accordion-collapse collapse">
                The navigative case is marked by the VC affix -ua’ (realized as -u’a) in formative Slot IX.  It identifies the entity whose literal or metaphorically inferred long axis serves as the direction of another entity’s path, course, arc, or trajectory of translative motion.  The ancient Polynesians sailed the ocean following (the paths of) the stars;  Hortense follows her own path; The UFO flew along (the direction of) Main Street;  He hit the ball across the park.
<br><br>
‘The children follow the way of the clowns.’
            </div>
        </div>
    </div>
</td>
                </tr>
            </table>
        <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#case7intro" aria-expanded="false" aria-controls="acase7intro">
            <p>Spatio-Temporal cases of the second group refer to positions in time, although they can be used metaphorically in spatial senses.</p>
            </button>
            <div id="case7intro" class="accordion-collapse collapse">
                This group of eight cases are used to identify contexts relating to time, although in many cases they can be also used metaphorically in spatial contexts.  The eight cases are concursive, assessive, periodic, prolapsive, precursive, postcursive, elapsive, and prolimitive. 
            </div>
        </div>
    </div>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case60" value="case60"></td>
                    <th><label class="form-check-label" for="case60">Concursive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase70" aria-expanded="false" aria-controls="acase70">
            The subject is the period of time during which an action occurs
            </button>
            <div id="acase70" class="accordion-collapse collapse">
                The concursive case is marked by the VC affix -ao’ (realized as -a’o) in formative Slot IX.  It identifies a “temporal locative” meaning ‘at or during the time of X’, i.e., the point or stretch in time at or during which an entity or an act/event exists or occurs.  Examples:  They died during the war; The clowns arrive at noon; Hortense showed up on Saturday.
<br><br>
‘during a war/during wartime’ ‘on Saturday’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case61" value="case61"></td>
                    <th><label class="form-check-label" for="case61">Assessive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase71" aria-expanded="false" aria-controls="acase71">
            The subject is an increment of time or space per which an action occurs
            </button>
            <div id="acase71" class="accordion-collapse collapse">
                The assessive case is marked by the VC affix -aö’ (realized as -a’ö) in formative Slot IX.  It identifies the increment of space or time or unit by which a contextual ratio of measurement is created, e.g., He charges by the minute;  It travels at 90 kilometers per hour;  He earns $25 per book;  The permitted allotment is two children per clown.
<br><br>
‘a pair of children per clown’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case62" value="case62"></td>
                    <th><label class="form-check-label" for="case62">Periodic</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase72" aria-expanded="false" aria-controls="acase72">
            The subject is a time frame in which an event occurs
            </button>
            <div id="acase72" class="accordion-collapse collapse">
                The periodic case is marked by the VC affix -eo’ (realized as -e’o) in formative Slot IX.  It identifies the span of time / time frame at some point(s) during which, separate events, repetitions, or durationally segmented acts or states take place. Examples would be He wrote the novel in/over six months; These clowns can corrupt your child within a few days; The woman has been ill a lot this year; For the last several concerts, my voice has been deteriorating.
<br><br>
‘It takes two days for a clown to corrupt a child.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case63" value="case63"></td>
                    <th><label class="form-check-label" for="case63">Prolapsive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase73" aria-expanded="false" aria-controls="acase73">
            An event lasts the duration of the subject
            </button>
            <div id="acase73" class="accordion-collapse collapse">
                The prolapsive case is marked by the VC affix -eö’ (realized as -e’ö) in formative Slot IX.  It identifies the duration of an act, condition, or event, i.e., how long it takes or lasts, e.g., He prayed through lunch, It rained all night, It took three days for the fever to break, She sang for an hour.
<br><br>
‘They sang for an hour.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case64" value="case64"></td>
                    <th><label class="form-check-label" for="case64">Precursive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase74" aria-expanded="false" aria-controls="acase74">
            An event occurs before the subject
            </button>
            <div id="acase74" class="accordion-collapse collapse">
                The precursive case is marked by the VC affix -oë’ (realized as -o’ë) in formative Slot IX.  It identifies an entity acting as a point in time prior to which an act, condition, or event occurs, e.g., ‘this city before the war’, ‘a presentation preceding the banquet’.
<br><br>
‘before the present moment’ ‘prior to Saturday’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case65" value="case65"></td>
                    <th><label class="form-check-label" for="case65">Postcursive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase75" aria-expanded="false" aria-controls="acase75">
            An event occurs after the subject
            </button>
            <div id="acase75" class="accordion-collapse collapse">
                The postcursive case is marked by the VC affix -öe’ (realized as -ö’e) in formative Slot IX.  It identifies an entity acting as a point in time after which, following which, subsequent to which, an act, state, or event occurs, e.g., ‘this city after the war’, ‘a presentation following the banquet’, ‘It’s been a long time since I danced’.
<br><br>
‘after the war’ ‘after the music recital’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case66" value="case66"></td>
                    <th><label class="form-check-label" for="case66">Elapsive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase76" aria-expanded="false" aria-controls="acase76">
            An event is separated from the present by the duration of the subject
            </button>
            <div id="acase76" class="accordion-collapse collapse">
                The elapsive case is marked by the VC affix -oe’ (realized as -o’e) in formative Slot IX.  It identifies the amount of time that has passed or is expected to pass between the contextual present and the time of the act, condition, or event being spoken of. It corresponds to English ‘…ago’ or ‘...from now’.  Examples would be Four years ago I was a student; Going back three generations, women could not even vote; Four years from now, I will be a student; Looking ahead three generations, clowns will rule the world; I will be home in three days; Little did he know that two months later he’d be a rich man.  The past vs. future distinction is determined from context, any aspectual morphology, or may be specified with the TPP affix (see Chapter 7 on Affixes regarding how to structure a Slot V or Slot VII affix).
<br><br>
‘four days ago / four days from now’ ‘They say the clowns arrived three winters ago.’
            </div>
        </div>
    </div>
</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case67" value="case67"></td>
                    <th><label class="form-check-label" for="case67">Prolimitive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acase77" aria-expanded="false" aria-controls="acase77">
            An event terminates by the end of the subject
            </button>
            <div id="acase77" class="accordion-collapse collapse">
                The prolimitive case is marked by the VC affix -oa’ (realized as -o’a) in formative Slot IX.  It identifies the spatio-temporal boundary point of a span of time or space during which or within which something is expected to or must occur or be situated.  Equivalent to English phrases: by the end of / within the period ending in / within the period ending with / before X is over / before X is u  p / inside of (the period signified by)’.  Examples:  I expect you to apologize by the time/before dinner is over; If the clowns are going to leave, it had better be before the children’s arrival.
<br><br>
‘by the end of four days from now’ ‘by the time of the clown’s arrival / by the time the clowns arrive’
            </div>
        </div>
    </div>
</td>
                </tr>
            </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let cases = document.getElementsByName("case");
    for (let i = 0; i < 68; i++) {
        cases[i].addEventListener('click', function() {
            caseModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        phase9(1)
    });
}

function caseModifyer(i){
    let caseBox = document.getElementById("builderBox9");
    let caseV = [
        "a", "ä", "e", "i", "ëi", "ö", "o", "ü", "u",
        "ai", "au", "ei", "eu", "ëu", "ou", "oi", "iu", "ui",
        "ia", "ie", "io", "iö", "eë", "uö", "uo", "ue", "ua",
        "ao", "aö", "eo", "eö", "oë", "öe", "oe", "öa", "oa",
        "a'a", "ä'ä", "e'e", "i'i", "ë'i", "ö'ö", "o'o", "u'u",
        "a'i", "a'u", "e'i", "e'u", "ë'u", "o'u", "o'i", "u'i",
        "i'a", "i'e", "i'o", "i'ö", "e'ë", "u'ö", "u'o", "u'a",
        "a'o", "a'ö", "e'o", "e'ö", "o'ë", "ö'e", "o'e", "o'a"
    ];
    caseBox.textContent = caseV[i];
}

//Phase 8_2: Illocution, which starts page 6
function phase8_2() {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#illocutionintro" aria-expanded="false" aria-controls="illocutionintro">
        The Illocution of your word refers to the purpose of the statement being made.
        </button>
        <div id="illocutionintro" class="accordion-collapse collapse">
            In addition to the five verbal categories shown in formative Slot VIII, as detailed in Chapter 5, there are two additional morphological categories that apply to verbal formatives — Illocution and Validation.  These categories are shown by the vocalic VK affix in Slot IX.  Note that in Chapter 4 above, we’ve already seen that Slot IX is used for the VC case affix for nouns.  The VK affix for verbs uses the same vowel-forms as affixes as the VC case affix — the distinction as to whether an affix in Slot IX is VC or VK is determined by the syllabic stress of the word.  If the word has ultimate stress (i.e., stress on the final syllable), the Slot IX value is VK ; otherwise, it is a VC case marker.  Sec. 6.1 below explains the categories of Illocution and Validation, while Sec. 6.1.3 below provides the Slot IX VK affix values denoting these categories.
            <br>
            Illocution refers to the type of “speech act” being made by a speaker, i.e., the purpose of the statement in terms of how the addressee is to interpret either its truth-value, or its requirements/demands upon the speaker in terms of a physical and/or psychological response.  There are nine illocutions.  Additionally, the first Illocution, ASSERTIVE, has eight sub-types relating to the evidentiary basis for the assertion (analyzed in Sec. 6.1.2 below under Validation).
        </div>
    </div>
</div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill0" value="ill0"></td>
                <th><label class="form-check-label" for="ill0">Assertive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution0" aria-expanded="false" aria-controls="aillocution0">
            The statement is a true claim about the world
            </button>
            <div id="aillocution0" class="accordion-collapse collapse">
                The statement is an assertion/proposition about the world which constitutes a truth claim
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill1" value="ill1"></td>
                <th><label class="form-check-label" for="ill1">Directive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution1" aria-expanded="false" aria-controls="aillocution1">
            The statement is a claim of commitment or a command
            </button>
            <div id="aillocution1" class="accordion-collapse collapse">
                The statement is either an imperative command to another party to do/be something, or a “commissive” statement committing the speaker to a specific state or course of action (i.e., a vow, promise, guarantee, etc.)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill2" value="ill2"></td>
                <th><label class="form-check-label" for="ill2">Declarative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution2" aria-expanded="false" aria-controls="aillocution2">
            The statement is a declaration
            </button>
            <div id="aillocution2" class="accordion-collapse collapse">
                A “performative” statement which. by its utterance/publication, creates a change of state (at least psychologically) for the addressees (i.e., a declaration, announcement, edict, etc.) 
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill3" value="ill3"></td>
                <th><label class="form-check-label" for="ill3">Interrogative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution3" aria-expanded="false" aria-controls="aillocution3">
            The statement is made as a question for more information
            </button>
            <div id="aillocution3" class="accordion-collapse collapse">
                A statement whose purpose is to inquire or seek information from the addressee (i.e., equivalent to an English WH-question)  -- see Sec. 10.6 for further explanation on the use of IRG Illocution
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill4" value="ill4"></td>
                <th><label class="form-check-label" for="ill4">Verificative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution4" aria-expanded="false" aria-controls="aillocution4">
            The statement is made as a question for a boolean question
            </button>
            <div id="aillocution4" class="accordion-collapse collapse">
                A statement whose purpose is to seek/obtain corroboration, confirmation, or verification (i.e., equivalent to a Yes/No question)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill5" value="ill5"></td>
                <th><label class="form-check-label" for="ill5">Admonitive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution5" aria-expanded="false" aria-controls="aillocution5">
            The statement is made as a warning
            </button>
            <div id="aillocution5" class="accordion-collapse collapse">
                A statement whose purpose is to provide advisory/admonitive information to the addressee (i.e., a warning)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill6" value="ill6"></td>
                <th><label class="form-check-label" for="ill6">Potentiative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution6" aria-expanded="false" aria-controls="aillocution6">
            The statement is something that is hoped to occur
            </button>
            <div id="aillocution6" class="accordion-collapse collapse">
                A statement of wishing, hoping, or other unreal(ized) provenance
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill7" value="ill7"></td>
                <th><label class="form-check-label" for="ill7">Hortative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution7" aria-expanded="false" aria-controls="aillocution7">
            The statement is something that is wished for, but is not possible
            </button>
            <div id="aillocution7" class="accordion-collapse collapse">
                A counterfactual statement indicating a desired but impossible state of affairs that cannot be realized (equivalent to English hortative constructions such as If only..., Were that..., If only it were so that...
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill8" value="ill8"></td>
                <th><label class="form-check-label" for="ill8">Conjectural</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aillocution8" aria-expanded="false" aria-controls="aillocution8">
            If the statement were true, then some attached statement would be true
            </button>
            <div id="aillocution8" class="accordion-collapse collapse">
                Equivalent to an English-language “if”-clause, indicating that the statement is offered as a conjectured hypothetical, ostensibly to be followed by a “then...” implicational clause.  Translatable as “If (it were the case that)...”
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let ill = document.getElementsByName("ill");
    let validation = 0;
    for (let i = 0; i < 9; i++) {
        ill[i].addEventListener('click', function() {
            illModifyer(i);
            validation = i + 1;
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        if (validation == 1) {
            phase8_2b();
            return;
        }
        phase9(0);
    });
}

function illModifyer(i){
    let illBox = document.getElementById("builderBox9");
    let illV = ["", "ái", "áu", "éi", "éu", "óu", "ói", "íu", "úi"];
    illBox.textContent = illV[i];
}

//Phase 8_2: Validation, which is a subset of the first Illocution
function phase8_2b() {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
    <div class="accordion-item">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#validationintro" aria-expanded="false" aria-controls="validationintro">
        Since you chose the assertive Illocution, you need to add a Validation. This demonstrates where you know this true statement about the world from.
        </button>
        <div id="validationintro" class="accordion-collapse collapse">
            In addition to the five verbal categories shown in formative Slot VIII, as detailed in Chapter 5, there are two additional morphological categories that apply to verbal formatives — Illocution and Validation.  These categories are shown by the vocalic VK affix in Slot IX.  Note that in Chapter 4 above, we’ve already seen that Slot IX is used for the VC case affix for nouns.  The VK affix for verbs uses the same vowel-forms as affixes as the VC case affix — the distinction as to whether an affix in Slot IX is VC or VK is determined by the syllabic stress of the word.  If the word has ultimate stress (i.e., stress on the final syllable), the Slot IX value is VK ; otherwise, it is a VC case marker.  Sec. 6.1 below explains the categories of Illocution and Validation, while Sec. 6.1.3 below provides the Slot IX VK affix values denoting these categories.
            <br>
            Illocution refers to the type of “speech act” being made by a speaker, i.e., the purpose of the statement in terms of how the addressee is to interpret either its truth-value, or its requirements/demands upon the speaker in terms of a physical and/or psychological response.  There are nine illocutions.  Additionally, the first Illocution, ASSERTIVE, has eight sub-types relating to the evidentiary basis for the assertion (analyzed in Sec. 6.1.2 below under Validation).
        </div>
    </div>
</div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val0" value="val0"></td>
                <th><label class="form-check-label" for="val0">Observational</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation0" aria-expanded="false" aria-controls="avalidation0">
            Present sensory knowledge or experience
            </button>
            <div id="avalidation0" class="accordion-collapse collapse">
                Present sensory knowledge or present sensory experience: “I perceive... / I know...”
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val1" value="val1"></td>
                <th><label class="form-check-label" for="val1">Recollective</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation1" aria-expanded="false" aria-controls="avalidation1">
            Past sensory knowledge or experience
            </button>
            <div id="avalidation1" class="accordion-collapse collapse">
                Past sensory knowledge or past sensory experience – “I remember... / I know (from memory)...”
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val2" value="val2"></td>
                <th><label class="form-check-label" for="val2">Purportive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation2" aria-expanded="false" aria-controls="avalidation2">
            Knowledge from a potentially verifiable third party source
            </button>
            <div id="avalidation2" class="accordion-collapse collapse">
                Knowledge from a definitive/(quasi-)verifiable 3rd party source:  “I’ve read... /  (an expert) has said...”
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val3" value="val3"></td>
                <th><label class="form-check-label" for="val3">Reportive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation3" aria-expanded="false" aria-controls="avalidation3">
            Knowledge directly from a third party source
            </button>
            <div id="avalidation3" class="accordion-collapse collapse">
                Knowledge from a 3rd party:  “I heard (from someone)... / someone has said...”
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val4" value="val4"></td>
                <th><label class="form-check-label" for="val4">Unspecified</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation4" aria-expanded="false" aria-controls="avalidation4">
            Deliberately unspecified source
            </button>
            <div id="avalidation4" class="accordion-collapse collapse">
                [Validation deliberately unspecified]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val5" value="val5"></td>
                <th><label class="form-check-label" for="val5">Imaginary</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation5" aria-expanded="false" aria-controls="avalidation5">
            The statement is false
            </button>
            <div id="avalidation5" class="accordion-collapse collapse">
                Unreal statement, not intended as true, based on whim, imagination, dream, altered mental state, etc.
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val6" value="val6"></td>
                <th><label class="form-check-label" for="val6">Conventional</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation6" aria-expanded="false" aria-controls="avalidation6">
            Collectively agreed upon traditional knowledge
            </button>
            <div id="avalidation6" class="accordion-collapse collapse">
                Cultural/conventional (i.e., collectively agreed-upon) knowledge:  “They say... / It is said...”
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val7" value="val7"></td>
                <th><label class="form-check-label" for="val7">Intuitive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation7" aria-expanded="false" aria-controls="avalidation7">
            Derived from intuition
            </button>
            <div id="avalidation7" class="accordion-collapse collapse">
                Intuition, hunch, subjective feeling, past experiences, etc. – “I feel... / I have a hunch... / something tells me...”
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val8" value="val8"></td>
                <th><label class="form-check-label" for="val8">Inferential</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalidation8" aria-expanded="false" aria-controls="avalidation8">
            Inferred from evidence
            </button>
            <div id="avalidation8" class="accordion-collapse collapse">
                Inference from evidence (or absence of alternatives), induction, extrapolation, etc.  “I infer... / I reason...”
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let val = document.getElementsByName("val");
    for (let i = 0; i < 9; i++) {
        val[i].addEventListener('click', function() {
            valModifyer(i);
        });
    }
    //check the situation for the first validation
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        phase9(0);
    });
}

function valModifyer(i){
    let valBox = document.getElementById("builderBox9");
    let valV = ["á", "â", "é", "í", "êi", "ô", "ó", "û", "ú"];
    valBox.textContent = valV[i];
}

//Phase 9: box 8, with a choice between Valence, Aspect, Phase, Level, or Effect. When case is used, case-scope is used, otherwise it's mood. All are on page 5, except case-scope, which is in 4.10. They will all separate into individual functions.
function phase9(p2) {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `Next comes a choice of what type of verb modification will go in the word.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod0" value="vMod0"></td>
                <th><label class="form-check-label" for="vMod0">Valence</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#achoice0" aria-expanded="false" aria-controls="achoice0">
            The Valence of a word shows what level of participation is performed by other parties in the described scene
            </button>
            <div id="achoice0" class="accordion-collapse collapse">
                The term Valence as used in this grammar refers to the manner of participation of two separate entities or parties to any given verb, i.e., participation by one party automatically implies participation by another party to the same act, event, or state in either a parallel, corollary, or complementary fashion. Such dual participation occurs naturally in the verbs of world languages and is the province of what is known as “co-active” verbs. While all languages implicitly have co-active verbs, Ithkuil explicitly shows this dual participation in a formal and systematic way. To illustrate the concept of co-activity in English compare the following pairs of sentences:
<br><br>
1a)  I found an old man. → 1b)  I found an empty can.<br>
2a)  I threw the ball at Sam. → 2b)  I threw the ball at the window.<br>
3a)  I performed in front of her. → 3b)  I performed in front of the wall.
<br><br>
Note that the first member of each sentence pair has an animate object of the verb (an old man, Sam, and her), while the second member of each pair has an inanimate object (an empty can, the window, and the wall). Now compare this set of sentence pairs to the similar set below:
<br><br>
1c)  I met an old man. → 1d)  * I met an empty can.<br>
2c)  I threw Sam the ball. → 2d)  * I threw the window the ball.<br>
3c)  I entertained her. → 3d)  * I entertained the wall.
<br><br>
The asterisk * indicates that the second sentence of these pairs is semantically unacceptable to English speakers. Why? The second set of sentence pairs parallel the first set except that the verbs find, throw at, and perform have been replaced by the semantically similar meet, throw, and entertain. Nevertheless, the use of inanimate objects with these latter three verbs appears unacceptable. The reason is that the verbs in the first set are “mono-active,” i.e., they do not require that the object participate in the action in any way, whereas the verbs in the second set are “co-active,” requiring that the object participate in the action along with the subject. Thus, while I can find an old man without the old man doing anything about it or even being aware of it, I cannot meet an old man without the old man also meeting me. I can throw a ball at Sam without Sam noticing, but if I throw Sam a ball it implies that he is expected to participate by catching it.
<br>
Similarly, I can perform in front of someone even if they’re asleep, but I can’t entertain them unless they are participating in the situation by observing me. The participatory relationship involving the second party of a co-active verb differs depending on the context. It can be a parallel relationship (i.e., both parties participate identically) as implied by the English adverb ‘together’ in He and I jog together, or a reciprocal relationship as in the sentence I met the old man (i.e., and so he met me) or in verbs used with the adverbial phrase ‘each other,’ as in We love each other. The relationship can be one of accompaniment as in I played along with him (e.g., as he sang), or a complementary relationship as in I threw Sam the ball (i.e., and so he caught it).
<br>
Other sorts of co-active relationships are possible. It is the differences in these relationships that are systematized in Ithkuil into the category called Valence. In English and other languages co-activity is rarely explicit and systematic (the use of adverbs such as ‘together,’ ‘each other,’ or prefixes such as ‘out-’ as in out-perform are some exceptions), and when lexified within a verb itself, are implicitly specific to that verb, giving rise to monoactive/co-active pairs such as find/meet, throw at/throw, perform/entertain, etc. In Ithkuil, co-activity is explicitly shown morphologically, and the types of co-active relationships, i.e., the valences of the verb, are systematic and fully productive for all verbs. As a result, no mono-active versus co-active lexical distinctions are necessary, i.e., all verbs can function monoactively as well as co-actively.
<br>
There are nine valences in New Ithkuil: the monoactive, parallel, corollary, reciprocal, complementary, duplicative, demonstrative,  contingent, and participative. Valence is shown by the vocalic VN affix in formative Slot VIII.  Note that the presence of a VN affix in Slot VIII requires that it be immediately followed by a consonantal CN affix denoting either the category of Mood (see Sec. 5.2 below) or Case-Scope (see Sec. 4.10).
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod1" value="vMod1"></td>
                <th><label class="form-check-label" for="vMod1">Phase</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#achoice1" aria-expanded="false" aria-controls="achoice1">
            The Phase of a word refers to the behavior of its duration
            </button>
            <div id="achoice1" class="accordion-collapse collapse">
                Phase refers to variances in the temporal pattern of how an act, condition or event occurs, e.g., in a momentary, lasting, or repetitive manner (or lack thereof). This is especially useful in describing phenomena that occur in sudden bursts of short duration, e.g., flashing, sputtering, blinking, alternating, etc. Phase functions closely with the morphological category of Extension, previously described in Sec. 3.4, to specify the durational nature, starting and ending, and operative pattern of a state, action or event.  Phase is shown by the vocalic VN affix value in Slot VIII.  The nine VN values showing Phase are different than those showing Valence above, i.e., showing Valence and Phase via the VN affix value in Slot VIII are mutually exclusive, meaning that if Slot VIII shows Valence, it cannot show Phase, and vice-versa.  (Note that it is possible to show either Valence or Phase on a formative by other means, as will be detailed in the Chapter on Adjuncts.)  The nine Phases are punctual, iterative, repetitive, intermittent, recurrent, frequentative, fragmentative, vacillitative, and fluctuative.
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod2" value="vMod2"></td>
                <th><label class="form-check-label" for="vMod2">Effect</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#achoice2" aria-expanded="false" aria-controls="achoice2">
            The Effect of the word demonstrates whether the situation benefits an involved party, or is to its detriment
            </button>
            <div id="achoice2" class="accordion-collapse collapse">
                The category of Effect indicates whether a formative is beneficial or detrimental to a particular party.  There is also a neutral or “unknown” value for Effect that indicates neither benefit nor detriment.  Effect is shown by the vocalic VN affix value in Slot VIII.  Effect may also be indicated using a -VXCS-  affix, an affixual adjunct, or via a Referential.  Absence of Effect is equivalent to Neutral Effect, i.e., no statement about the Effect is being made (e.g., because Effect is shown elsewhere in the sentence on a different formative or via a Referential or modular adjunct).
<br>
The nine VN values showing Phase are different than those showing Valence or Phase above, i.e., showing Valence, Phase or Effect via the VN affix value in Slot VIII are all mutually exclusive, meaning that if Slot VIII shows Effect, it cannot show Valence or Phase.  (Note that it is possible to show either Valence or Phase or Effect on a formative by other means, as will be detailed in the Chapter on Adjuncts.)  The nine Effects are described below, with examples of their use shown in Sec. 5.4.10.
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod3" value="vMod3"></td>
                <th><label class="form-check-label" for="vMod3">Level</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#achoice3" aria-expanded="false" aria-controls="achoice3">
            The Level of a word describes how closely it is compared to something
            </button>
            <div id="achoice3" class="accordion-collapse collapse">
                Level corresponds roughly to what is known as degree of comparison in other languages. Many languages morphologically indicate degrees of comparison as exemplified by the English suffixes -er and -est seen in great-greater-greatest, or alternately with the adverbs more and most, as well as their negative counterparts less and least. The New Ithkuil comparison schema is much more complex than those found in natural languages and is designed to eliminate various ambiguities that arise from those simpler schemata, as discussed below.
<br><br>
The comparison schemata of natural languages tend to grossly under-specify the exact semantic nature of the comparison. A clear case of such under-specification can be seen in an English example sentence such as Jane is healthier. This sentence can mean any of the following:
<br><br>
1.       Jane's state of health has improved, although she is still unwell.<br>
2.       Jane's state of health has improved so that now she is well (whereas before she was unwell).<br>
3.       Jane's state of health is even better than it previously was (i.e., she was healthy before, but is even healthier now).<br>
4.       Jane's state of health is not as poor as someone else's state of health (although neither Jane nor the other person are well).<br>
5.       Jane's state of health is better than someone else's state of health, so that Jane can be considered healthy while the other is unwell.<br>
6.       Jane's state of health is better than someone else's state of health, even though both can be considered healthy.
<br><br>
This ambiguity is not alleviated even when we specify a party to which Jane's health is being compared as in Jane is healthier than Sue, which can mean:
<br><br>
a)      Jane's state of health is not as poor as Sue's although both are unwell.<br>
b)      Jane's state of health is better than Sue's, so that Jane can be considered well while Sue is unwell.<br>
c)       Both Jane and Sue are healthy, but Jane's state of health is even better than Sue's.<br>
d)      Jane's state of health is not as poor as Sue's (although neither Jane nor the other person are well).
<br><br>
This sort of ambiguity allows odd-sounding sentences such as Snow is warmer (e.g., than liquid nitrogen) to be perfectly grammatical. What is important to note about the above analysis is that the words healthier or warmer do not indicate in the actual context of usage whether a person is actually healthy or whether snow is actually warm. Rather English -er and -est (and more and most) as well as their negative counterparts (less and least) merely serve to indicate on a relative scale a relationship between two entities being compared (or where only one party is mentioned, in relationship to some unspecified standard or expectation). Additional statements are needed to clarify the actual context to determine where the entities fall on the quantitative "spectrum" or range of the particular quality or attribute pair in question, e.g., unhealthy <—> healthy.
<br>
The New Ithkuil comparison scheme inherently specifies such relative comparison while simultaneously specifying placement within the qualitative spectrum, so that ambiguity as to whether “healthier” means the person is well or unwell is eliminated.
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod4" value="vMod4"></td>
                <th><label class="form-check-label" for="vMod4">Aspect</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#achoice4" aria-expanded="false" aria-controls="achoice4">
            The Aspect of the word refers to how it related to the contextual present
            </button>
            <div id="achoice4" class="accordion-collapse collapse">
                Aspect provides detailed and specific temporal information about the verb, not in relation to the speaker’s present moment of utterance (as with Perspective in Sec. 3.3), but rather in relation to the contextual “present” of the act, condition, or event being spoken about. There are 36 aspects. For the most part, they translate various common adverbial phrases used in English.       
<br>
Aspect is shown by the VN vocalic affix in Slot VIII, but is immediately followed by a different CN consonantal affix value than for Valence, Phase, Effect, or Level.  It is this different set of CN affix values which distinguish the 36 VN Aspect affixes from the 36 VN affixes associated with Valence, Phase, Effect, and Level.
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let vMod = document.getElementsByName("vMod");
    let choice = 0;
    for (let i = 0; i < 5; i++) {
        vMod[i].addEventListener('click', function() {
            choice = i + 1;
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        if (choice == 0) {
            return;
        }
        switch (choice - 1) {
            case 0:
                phase9_1a(p2);
                break;
            case 1:
                phase9_1b(p2);
                break;
            case 2:
                phase9_1c(p2);
                break;
            case 3:
                phase9_1d(p2);
                break;
            case 4:
                phase9_1e(p2);
                break;
        }
    });
}

//Phase 9: 1a: Valence
function phase9_1a(p2) {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#valenceintro" aria-expanded="false" aria-controls="valenceintro">
            The Valence of a word shows what level of participation is performed by other parties in the described scene.
            </button>
            <div id="valenceintro" class="accordion-collapse collapse">
                The term Valence as used in this grammar refers to the manner of participation of two separate entities or parties to any given verb, i.e., participation by one party automatically implies participation by another party to the same act, event, or state in either a parallel, corollary, or complementary fashion. Such dual participation occurs naturally in the verbs of world languages and is the province of what is known as “co-active” verbs. While all languages implicitly have co-active verbs, Ithkuil explicitly shows this dual participation in a formal and systematic way. To illustrate the concept of co-activity in English compare the following pairs of sentences:
<br><br>
1a)  I found an old man. → 1b)  I found an empty can.<br>
2a)  I threw the ball at Sam. → 2b)  I threw the ball at the window.<br>
3a)  I performed in front of her. → 3b)  I performed in front of the wall.
<br><br>
Note that the first member of each sentence pair has an animate object of the verb (an old man, Sam, and her), while the second member of each pair has an inanimate object (an empty can, the window, and the wall). Now compare this set of sentence pairs to the similar set below:
<br><br>
1c)  I met an old man. → 1d)  * I met an empty can.<br>
2c)  I threw Sam the ball. → 2d)  * I threw the window the ball.<br>
3c)  I entertained her. → 3d)  * I entertained the wall.
<br><br>
The asterisk * indicates that the second sentence of these pairs is semantically unacceptable to English speakers. Why? The second set of sentence pairs parallel the first set except that the verbs find, throw at, and perform have been replaced by the semantically similar meet, throw, and entertain. Nevertheless, the use of inanimate objects with these latter three verbs appears unacceptable. The reason is that the verbs in the first set are “mono-active,” i.e., they do not require that the object participate in the action in any way, whereas the verbs in the second set are “co-active,” requiring that the object participate in the action along with the subject. Thus, while I can find an old man without the old man doing anything about it or even being aware of it, I cannot meet an old man without the old man also meeting me. I can throw a ball at Sam without Sam noticing, but if I throw Sam a ball it implies that he is expected to participate by catching it.
<br>
Similarly, I can perform in front of someone even if they’re asleep, but I can’t entertain them unless they are participating in the situation by observing me. The participatory relationship involving the second party of a co-active verb differs depending on the context. It can be a parallel relationship (i.e., both parties participate identically) as implied by the English adverb ‘together’ in He and I jog together, or a reciprocal relationship as in the sentence I met the old man (i.e., and so he met me) or in verbs used with the adverbial phrase ‘each other,’ as in We love each other. The relationship can be one of accompaniment as in I played along with him (e.g., as he sang), or a complementary relationship as in I threw Sam the ball (i.e., and so he caught it).
<br>
Other sorts of co-active relationships are possible. It is the differences in these relationships that are systematized in Ithkuil into the category called Valence. In English and other languages co-activity is rarely explicit and systematic (the use of adverbs such as ‘together,’ ‘each other,’ or prefixes such as ‘out-’ as in out-perform are some exceptions), and when lexified within a verb itself, are implicitly specific to that verb, giving rise to monoactive/co-active pairs such as find/meet, throw at/throw, perform/entertain, etc. In Ithkuil, co-activity is explicitly shown morphologically, and the types of co-active relationships, i.e., the valences of the verb, are systematic and fully productive for all verbs. As a result, no mono-active versus co-active lexical distinctions are necessary, i.e., all verbs can function monoactively as well as co-actively.
<br>
There are nine valences in New Ithkuil: the monoactive, parallel, corollary, reciprocal, complementary, duplicative, demonstrative,  contingent, and participative. Valence is shown by the vocalic VN affix in formative Slot VIII.  Note that the presence of a VN affix in Slot VIII requires that it be immediately followed by a consonantal CN affix denoting either the category of Mood (see Sec. 5.2 below) or Case-Scope (see Sec. 4.10).  The nine valences are explained below.
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence0" value="valence0"></td>
                <th><label class="form-check-label" for="valence0">Monoactive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence0" aria-expanded="false" aria-controls="avalence0">
            No other parties are participating
            </button>
            <div id="avalence0" class="accordion-collapse collapse">
                The monoactive valence is the default valence and indicates a lack of co-activity, i.e., no participation by a second party is implied.
<br><br>
‘Two children are playing on the floor.’ [the implication being that the two children are not playing with each other nor are they necessarily playing the same game]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence1" value="valence01"></td>
                <th><label class="form-check-label" for="valence1">Parallel</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence1" aria-expanded="false" aria-controls="avalence1">
            A second party is doing the same action as the subject
            </button>
            <div id="avalence1" class="accordion-collapse collapse">
                The parallel valence indicates that a second party is engaging in the same activity as the first party at same time. It would be used in translating sentences such as The children all sang together, We both went jogging on the parkway.
<br><br>
‘Two children are playing on the floor.’ [they are playing the same kind of game but separately from each other]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence2" value="valence2"></td>
                <th><label class="form-check-label" for="valence2">Corollary</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence2" aria-expanded="false" aria-controls="avalence2">
            A second party is doing a different action at the same time as the subject
            </button>
            <div id="avalence2" class="accordion-collapse collapse">
                The corollary valence is similar to the parallel, except that the second party engages in related activity at the same time as the first party, rather than the same activity. It would be used in translating sentences such as The children played in the yard (i.e., each child engaged in a different play activity) or The band played my favorite song (implying that not everyone in the band was playing the same instrument, or perhaps that someone in the band sang as opposed to playing an instrument).
<br><br>
‘Two children are playing on the floor.’ [they are playing at the same time, but each is playing a different game]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence3" value="valence3"></td>
                <th><label class="form-check-label" for="valence3">Reciprocal</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence3" aria-expanded="false" aria-controls="avalence3">
            The parties are doing an action together
            </button>
            <div id="avalence3" class="accordion-collapse collapse">
                The reciprocal valence indicates identical activity by one party directed at another party and vice-versa, thus translating the English adverbial phrases ‘each other’ and ‘one another,’ as in The clown and the grocer despise one another.  NOTE, however, that in sentences where two parties in a reciprocal relationship are named by one referent, the verb often requires use of the SBS suffix on the referent to indicate that separate parties within the named referent are participating in the reciprocal relationship, otherwise, the party named will be assumed as a whole to constitute one “side” of the reciprocal activity (as in the example immediately below).
<br><br>
‘Two children are playing on the floor.’ [they are playing with another, unnamed party, presumably other children]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence4" value="valence4"></td>
                <th><label class="form-check-label" for="valence4">Complementary</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence4" aria-expanded="false" aria-controls="avalence4">
            A second party does a complimentary action to that of the subject
            </button>
            <div id="avalence4" class="accordion-collapse collapse">
                The complementary valence indicates that the second party performs a complementary activity to that of the first party. By “complementary” is meant an activity different from that of the first party, but necessary to complete the whole of the joint activity, i.e., the “other half” of the joint activity. This is exemplified in sentences such as The man and his son played catch, Hortense took me into the woods, The clown read the children a story, My back itches so I scratch it, where ‘played catch’ implies the complementary activities of throwing and catching, ‘took (into the woods)’ implies someone leading while the other follows, ‘read’ implies a reader and an audience, and ‘itches’ implies scratching.
<br><br>
‘Two children are playing on the floor.’ [they are playing a coplementary game/activity with each other, where one performs one half/side of the activity and the other performs the other half]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence5" value="valence5"></td>
                <th><label class="form-check-label" for="valence5">Duplicative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence5" aria-expanded="false" aria-controls="avalence5">
            A second party copies the action of the subject
            </button>
            <div id="avalence5" class="accordion-collapse collapse">
                The duplicative valence indicates that the second party copies or repeats the activity of the first party, as in the sentences Let’s draw a picture (i.e., I’ll draw it first, then you draw the same picture), They both read that book (i.e., first one, then the other), I bought a new car (i.e., and now someone else is buying a new car, too).
<br><br>
‘Two children are playing on the floor.’ [where one child performs a play activity and the second child then copies/duplicates the same activity]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence6" value="valence6"></td>
                <th><label class="form-check-label" for="valence6">Demonstrative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence6" aria-expanded="false" aria-controls="avalence6">
            The subject demonstrates how to perform an action to a second party
            </button>
            <div id="avalence6" class="accordion-collapse collapse">
                The demonstrative valence indicates that the first party demonstrates for the second party how to do something or what to do. Thus an Ithkuil sentence constructed as We played chess with the verb in the demonstrative valence would mean ‘I showed her how to play chess,’ while the sentence constructed as They fought us in this valence would mean ‘They taught us how to fight.’
<br><br>
‘Two children are on the floor and one is showing the other how to play (a game).’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence7" value="valence7"></td>
                <th><label class="form-check-label" for="valence7">Contingent</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence7" aria-expanded="false" aria-controls="avalence7">
            The subject performs an action, with the intent that a second party performs a sequential next action
            </button>
            <div id="avalence7" class="accordion-collapse collapse">
                The contingent valence indicates that the second party engages in the next or dependent phase of a multi-part activity, the specific activity being dependent on context. Thus the Ithkuil sentence I started the campfire for my friend in the contingent implies that the friend then performed the next logical step, i.e., he cooked the food.
<br><br>
‘Two children are playing on the floor and one performs one part of the play activity, then the other performs the next part.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence8" value="valence8"></td>
                <th><label class="form-check-label" for="valence8">Participative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#avalence8" aria-expanded="false" aria-controls="avalence8">
            Both parties participated in an action together
            </button>
            <div id="avalence8" class="accordion-collapse collapse">
                The participative valence indicates that the parties take part in an activity involving a greater whole, translatable by the English phrase ‘take part in.…’ Thus, the Ithkuil sentence They raced in the participative means ‘They each took part in the race.’
<br><br>
‘Two children are on the floor taking part in the play activity.’
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let valence = document.getElementsByName("valence");
    for (let i = 0; i < 9; i++) {
        valence[i].addEventListener('click', function() {
            valenceModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        if (p2 == 0) {
            phase9_2a(0);
            return;
        }
        phase9_2b(0);
    });
}

function valenceModifyer(i) {
    let valenceBox = document.getElementById("bb8.1");
    let valenceV = ["", "ä", "e", "i", "ëi", "ö", "o", "ü", "u"];
    valenceBox.textContent = valenceV[i];
}

//Phase 9: 1b: Phase
function phase9_1b(p2) {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#phaseintro" aria-expanded="false" aria-controls="phaseintro">
            The Phase of a word refers to the behavior of its duration.
            </button>
            <div id="phaseintro" class="accordion-collapse collapse">
                Phase refers to variances in the temporal pattern of how an act, condition or event occurs, e.g., in a momentary, lasting, or repetitive manner (or lack thereof). This is especially useful in describing phenomena that occur in sudden bursts of short duration, e.g., flashing, sputtering, blinking, alternating, etc. Phase functions closely with the morphological category of Extension, previously described in Sec. 3.4, to specify the durational nature, starting and ending, and operative pattern of a state, action or event.  Phase is shown by the vocalic VN affix value in Slot VIII.  The nine VN values showing Phase are different than those showing Valence above, i.e., showing Valence and Phase via the VN affix value in Slot VIII are mutually exclusive, meaning that if Slot VIII shows Valence, it cannot show Phase, and vice-versa.  (Note that it is possible to show either Valence or Phase on a formative by other means, as will be detailed in the Chapter on Adjuncts.)  The nine Phases are punctual, iterative, repetitive, intermittent, recurrent, frequentative, fragmentative, vacillitative, and fluctuative, described below.
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase0" value="phase0"></td>
                <th><label class="form-check-label" for="phase0">Punctual</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase0" aria-expanded="false" aria-controls="aphase0">
            There is a single instantaneous event
            </button>
            <div id="aphase0" class="accordion-collapse collapse">
                The punctual Phase is shown by the VN affix value -ai- in Slot VIII.  It describes an act, condition, or event which is point-like, momentary or instantaneous in nature, such as an explosion, a flash of lightning, a blow, a single handclap, a collision between two objects, a stab of pain, a single cough, the clicking of a lock, etc.   It can be visually represented along a timeline by a single point, e.g.,<pre style="background-color: #fac68b !important;">  •</pre>
<br><br>
‘The alien device (has) emitted a single short beeping sound.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase1" value="phase1"></td>
                <th><label class="form-check-label" for="phase1">Iterative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase1" aria-expanded="false" aria-controls="aphase1">
            There are multiple iterations of an instantaneous event occurring rapidly
            </button>
            <div id="aphase1" class="accordion-collapse collapse">
                The iterative Phase is shown by the VN affix value -au- in Slot VIII.  It refers to a momentary or instantaneous event, like the punctual above, which repeats itself in a rapid, on/off, staccato manner, like a machine gun burst, strobe light burst, an alarm bell ringing, or the quick unconscious tapping of a finger, the whole considered as a single event.  Visual representation:<pre style="background-color: #fac68b !important;">   • • • •</pre>
<br><br>
‘The alien device (has) emitted a series of short beeping sounds.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase2" value="phase2"></td>
                <th><label class="form-check-label" for="phase2">Repetitive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase2" aria-expanded="false" aria-controls="aphase2">
            There are multiple iterations of a brief event occurring rapidly
            </button>
            <div id="aphase2" class="accordion-collapse collapse">
                The repetitive Phase is shown by the VN affix value -ei- in Slot VIII.  It refers to a relatively brief event of indeterminate or vague duration but repeated in an on/off staccato manner, like a car horn being honked repeatedly in a fast steady rhythm, or an automatic machine press.   Visual representation:<pre style="background-color: #fac68b !important;">  — — — —</pre>
<br><br>
‘The alien device (has) emitted a series of long beeping sounds.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase3" value="phase3"></td>
                <th><label class="form-check-label" for="phase3">Intermittent</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase3" aria-expanded="false" aria-controls="aphase3">
            There are multiple iterations of an instantaneous event occurring with a longer time between them
            </button>
            <div id="aphase3" class="accordion-collapse collapse">
                The intermittent Phase is shown by the VN affix value -eu- in Slot VIII.  It is similar to the iterative above, identifying a repetitive occurrence of a punctual event, however, unlike the iterative, the duration of time between repetitions is relatively long and contextually relevant. It would be used in describing the downbeat pattern of a pop song, the ongoing snapping of fingers to music, the steady one-drop-at-a-time dripping of a faucet, etc.   Visual representation:<pre style="background-color: #fac68b !important;">  •   •   •   •</pre>
<br><br>
‘The alien device (has) emitted a repeating short beeping sound.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase4" value="phase4"></td>
                <th><label class="form-check-label" for="phase4">Recurrent</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase4" aria-expanded="false" aria-controls="aphase4">
            There are multiple iterations of a long event occurring with a long time between them
            </button>
            <div id="aphase4" class="accordion-collapse collapse">
                The recurrent Phase is shown by the VN affix value -ëu- in Slot VIII.  It is to the repetitive as the intermittent is to the iterative. It indicates a slow repetition of an event, where the duration between occurrences is relatively long and contextually relevant. Exemplified by the sounding of a foghorn, or the ongoing hooting of an owl.   Visual representation:<pre style="background-color: #fac68b !important;">    —   —   —   —</pre>  
<br><br>
‘The alien device (has) emitted a repeating long beeping sound.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase5" value="phase5"></td>
                <th><label class="form-check-label" for="phase5">Frequentative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase5" aria-expanded="false" aria-controls="aphase5">
            There are multiple iterations of an instantaneous event occurring rapidly, with longer pauses between sets of iterations
            </button>
            <div id="aphase5" class="accordion-collapse collapse">
                The frequentative Phase is shown by the VN affix value -ou- in Slot VIII.  It indicates an iterative occurrence (a single set of punctual repetitions) which in turn repeats at intervals, the whole considered as a single event. Examples would be the repetitive sets of hammerings of a woodpecker or the repeated short bursts of a jackhammer.   Visual representation:<pre style="background-color: #fac68b !important;"> • • •  • • •  • • •  • • •</pre>
<br><br>
‘The alien device (has) emitted a repeating series of single beeping sounds.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase6" value="phase6"></td>
                <th><label class="form-check-label" for="phase6">Fragmentative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase6" aria-expanded="false" aria-controls="aphase6">
            There are multiple iterations of an instantaneous event occurring rapidly, with longer pauses between the sets of iterations of randomly differing lengths
            </button>
            <div id="aphase6" class="accordion-collapse collapse">
                The fragmentative Phase is shown by the VN affix value -oi- in Slot VIII.  It indicates a random pattern of punctual occurrences, the whole considered as a single event.    Visual representation:<pre style="background-color: #fac68b !important;">   • •  • • •   • •  • • • • •   •  • •</pre>
<br><br>
‘The alien device (has) emitted several random series of repeating short beeping sounds.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase7" value="phase7"></td>
                <th><label class="form-check-label" for="phase7">Vacilltative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase7" aria-expanded="false" aria-controls="aphase7">
            There are multiple iterations of a long event occurring rapidly, with longer pauses between the sets of iterations of randomly differing lengths
            </button>
            <div id="aphase7" class="accordion-collapse collapse">
                The vacillitative Phase is shown by the VN affix value -iu- in Slot VIII.  It functions as a non-punctual counterpart to the fragmentative, i.e., with a pattern such visually illustrated as:<pre style="background-color: #fac68b !important;">     — – –      — —       — –        —        – — —</pre>
<br><br>
‘The alien device (has) emitted several random series of repeating long beeping sounds.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase8" value="phase8"></td>
                <th><label class="form-check-label" for="phase8">Fluctuative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aphase8" aria-expanded="false" aria-controls="aphase8">
            There are multiple iterations of both long and instantaneous versions of the event, with both short and long pauses between them, in random sequence
            </button>
            <div id="aphase8" class="accordion-collapse collapse">
                The fluctuative Phase is shown by the VN affix value -ui- in Slot VIII.  It indicates a random pattern of both punctual and longer occurrences. An example would be the “sputtering” of a lighted fuse, the random patterns of tongues of flames, the chirping of birds in the wild, etc.  Visual representation:<pre style="background-color: #fac68b !important;"> — • • —  • — • •  — • • — • • •  • •  —— • — • •</pre>
<br><br>
‘The alien device (has) emitted a string of random short and long beeping sounds.’
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let phase = document.getElementsByName("phase");
    for (let i = 0; i < 9; i++) {
        phase[i].addEventListener('click', function() {
            phaseModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        if (p2 == 0) {
            phase9_2a(0);
            return;
        }
        phase9_2b(0);
    });
}

function phaseModifyer(i) {
    let phaseBox = document.getElementById("bb8.1");
    let phaseV = ["ai", "au", "ei", "eu", "ëu", "ou", "oi", "iu", "ui"];
    phaseBox.textContent = phaseV[i];
}

//Phase 9: 1c: Effect
function phase9_1c(p2) {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#effectintro" aria-expanded="false" aria-controls="effectintro">
            The Effect of the word demonstrates whether the situation benefits an involved party, or is to its detriment.
            </button>
            <div id="effectintro" class="accordion-collapse collapse">
                The category of Effect indicates whether a formative is beneficial or detrimental to a particular party.  There is also a neutral or “unknown” value for Effect that indicates neither benefit nor detriment.  Effect is shown by the vocalic VN affix value in Slot VIII.  Effect may also be indicated using a -VXCS-  affix, an affixual adjunct, or via a Referential.  Absence of Effect is equivalent to Neutral Effect, i.e., no statement about the Effect is being made (e.g., because Effect is shown elsewhere in the sentence on a different formative or via a Referential or modular adjunct).
<br>
The nine VN values showing Phase are different than those showing Valence or Phase above, i.e., showing Valence, Phase or Effect via the VN affix value in Slot VIII are all mutually exclusive, meaning that if Slot VIII shows Effect, it cannot show Valence or Phase.  (Note that it is possible to show either Valence or Phase or Effect on a formative by other means, as will be detailed in the Chapter on Adjuncts.)  The nine Effects are described below, with examples of their use shown in Sec. 5.4.10.
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect0" value="effect0"></td>
                <th><label class="form-check-label" for="effect0">Beneficial to Speaker</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect0" aria-expanded="false" aria-controls="aeffect0">
Beneficial to speaker
            </button>
            <div id="aeffect0" class="accordion-collapse collapse">
                Beneficial to speaker Effect is shown by a  VN affix value of -ia- (or -uä- if immediately preceded by a -y-) in Slot VIII.  It indicates that the formative is of benefit to the first-person speaker of the sentence.
<br><br>
‘It’s the clown who’s driving the car.’ [which is good for me because it means I don’t have to drive, or because I can’t drive it. etc.]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect1" value="effect1"></td>
                <th><label class="form-check-label" for="effect1">Beneficial to Addressee</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect1" aria-expanded="false" aria-controls="aeffect1">
Beneficial to addressee
            </button>
            <div id="aeffect1" class="accordion-collapse collapse">
                Beneficial to addressee Effect is shown by a  VN affix value of -ie- (or -uë- if immediately preceded by a -y-) in Slot VIII.  It indicates that the formative is of benefit to the addressee of the sentence, i.e., the party to whom the speaker of the sentence is speaking.
<br><br>
‘I’m told it’s raining outside.’ [which is good for you since you’re allergic to sunlight/forgot your sunscreen/etc. ]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect2" value="effect2"></td>
                <th><label class="form-check-label" for="effect2">Beneficial to Third Party</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect2" aria-expanded="false" aria-controls="aeffect2">
Beneficial to a third party
            </button>
            <div id="aeffect2" class="accordion-collapse collapse">
                Beneficial to third party Effect is shown by a  VN affix value of -io- (or -üä- if immediately preceded by a -y-) in Slot VIII.  It indicates that the formative is of benefit to a third party other than the speaker or the addressee of the sentence.
<br><br>
‘The dog’s owner has returned.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect3" value="effect3"></td>
                <th><label class="form-check-label" for="effect3">Beneficial to Self</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect3" aria-expanded="false" aria-controls="aeffect3">
            Beneficial to the word itself
            </button>
            <div id="aeffect3" class="accordion-collapse collapse">
                Beneficial to self Effect is shown by a  VN affix value of -iö- (or -üë- if immediately preceded by a -y-) in Slot VIII.  It indicates that the formative is of benefit to the formative itself to which the affix is attached.
<br><br>
‘Here’s the winner! / We have a winner!’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect4" value="effect4"></td>
                <th><label class="form-check-label" for="effect4">Unknown Benefit</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect4" aria-expanded="false" aria-controls="aeffect4">
            The beneficial status is unknown or irrelevant
            </button>
            <div id="aeffect4" class="accordion-collapse collapse">
                Unknown benefit Effect is shown by a  VN affix value of -eë- in Slot VIII.  It indicates that the formative is either of unknown benefit or detriment to any party or that any benefit or detriment to a party is irrelevant or inapplicable.
<br><br>
‘There’s a spheroidal object in the yard.’ [unknown whether this is something good or bad]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect5" value="effect5"></td>
                <th><label class="form-check-label" for="effect5">Detrimental to Self</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect5" aria-expanded="false" aria-controls="aeffect5">
            Detrimental to the word itself
            </button>
            <div id="aeffect5" class="accordion-collapse collapse">
                Detrimental to self Effect is shown by a  VN affix value of -uö- (or -öë- if immediately preceded by a -w-) in Slot VIII.  It indicates that the formative is detrimental to the formative itself to which the affix is attached.
<br><br>
‘What a total loser!’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect6" value="effect6"></td>
                <th><label class="form-check-label" for="effect6">Detrimental to Third Party</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect6" aria-expanded="false" aria-controls="aeffect6">
Detrimental to a third party
            </button>
            <div id="aeffect6" class="accordion-collapse collapse">
                Detrimental to third party Effect is shown by a  VN affix value of -uo- (or -öä- if immediately preceded by a -w-) in Slot VIII.  It indicates that the formative is detrimental to a third party other than the speaker or the addressee of the sentence.
<br><br>
‘The dog’s illness has returned.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect7" value="effect7"></td>
                <th><label class="form-check-label" for="effect7">Detrimental to Addressee</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect7" aria-expanded="false" aria-controls="aeffect7">
Detrimental to addressee
            </button>
            <div id="aeffect7" class="accordion-collapse collapse">
                Detrimental to addressee Effect is shown by a  VN affix value of -ue- (or -ië- if immediately preceded by a -w-) in Slot VIII.  It indicates that the formative is detrimental to the addressee of the sentence, i.e., the party to whom the speaker of the sentence is speaking.
<br><br>
‘I’m told it’s raining outside.’ [which is bad for you since you don’t have an umbrella, are attending an outdoor event, etc.]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect8" value="effect8"></td>
                <th><label class="form-check-label" for="effect8">Detrimental to Speaker</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aeffect8" aria-expanded="false" aria-controls="aeffect8">
Detrimental to speaker
            </button>
            <div id="aeffect8" class="accordion-collapse collapse">
                Detrimenal to speaker Effect is shown by a  VN affix value of -ua- (or -iä- if immediately preceded by a -w-) in Slot VIII.  It indicates that the formative is detrimental to the first-person speaker of the sentence.
<br><br>
‘It’s the clown who’s driving the car.’ [i.e., which is bad for me because I don’t want to be in a car with a clown driving]
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let effect = document.getElementsByName("effect");
    for (let i = 0; i < 9; i++) {
        effect[i].addEventListener('click', function() {
            effectModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        if (p2 == 0) {
            phase9_2a(0);
            return;
        }
        phase9_2b(0);
    });
}

function effectModifyer(i) {
    let effectBox = document.getElementById("bb8.1");
    let effectV = ["ia", "ie", "io", "iö", "eë", "uö", "uo", "ue", "ua"];
    effectBox.textContent = effectV[i];
}

//Phase 9: 1d: Level
function phase9_1d(p2) {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#levelintro" aria-expanded="false" aria-controls="levelintro">
            The Level of a word describes how closely it is compared to something.
            </button>
            <div id="levelintro" class="accordion-collapse collapse">
                Level corresponds roughly to what is known as degree of comparison in other languages. Many languages morphologically indicate degrees of comparison as exemplified by the English suffixes -er and -est seen in great-greater-greatest, or alternately with the adverbs more and most, as well as their negative counterparts less and least. The New Ithkuil comparison schema is much more complex than those found in natural languages and is designed to eliminate various ambiguities that arise from those simpler schemata, as discussed below.
<br><br>
The comparison schemata of natural languages tend to grossly under-specify the exact semantic nature of the comparison. A clear case of such under-specification can be seen in an English example sentence such as Jane is healthier. This sentence can mean any of the following:
<br><br>
1.       Jane's state of health has improved, although she is still unwell.<br>
2.       Jane's state of health has improved so that now she is well (whereas before she was unwell).<br>
3.       Jane's state of health is even better than it previously was (i.e., she was healthy before, but is even healthier now).<br>
4.       Jane's state of health is not as poor as someone else's state of health (although neither Jane nor the other person are well).<br>
5.       Jane's state of health is better than someone else's state of health, so that Jane can be considered healthy while the other is unwell.<br>
6.       Jane's state of health is better than someone else's state of health, even though both can be considered healthy.
<br><br>
This ambiguity is not alleviated even when we specify a party to which Jane's health is being compared as in Jane is healthier than Sue, which can mean:
<br><br>
a)      Jane's state of health is not as poor as Sue's although both are unwell.<br>
b)      Jane's state of health is better than Sue's, so that Jane can be considered well while Sue is unwell.<br>
c)       Both Jane and Sue are healthy, but Jane's state of health is even better than Sue's.<br>
d)      Jane's state of health is not as poor as Sue's (although neither Jane nor the other person are well).
<br><br>
This sort of ambiguity allows odd-sounding sentences such as Snow is warmer (e.g., than liquid nitrogen) to be perfectly grammatical. What is important to note about the above analysis is that the words healthier or warmer do not indicate in the actual context of usage whether a person is actually healthy or whether snow is actually warm. Rather English -er and -est (and more and most) as well as their negative counterparts (less and least) merely serve to indicate on a relative scale a relationship between two entities being compared (or where only one party is mentioned, in relationship to some unspecified standard or expectation). Additional statements are needed to clarify the actual context to determine where the entities fall on the quantitative "spectrum" or range of the particular quality or attribute pair in question, e.g., unhealthy <—> healthy.
<br>
The New Ithkuil comparison scheme inherently specifies such relative comparison while simultaneously specifying placement within the qualitative spectrum, so that ambiguity as to whether “healthier” means the person is well or unwell is eliminated.
<br><br>
An additional aspect of New Ithkuil comparison is the concept of relative comparison versus absolute comparison. This is an important concept which impacts the truth value of a statement based upon context. Specifically, relative comparison allows for statements to be true within the narrow confines of the context-at-hand, whereas absolute comparison allows for statements to be true without reference to any specific context. This can be illustrated by the following examples.
<br><br>
a)       Sirius is the brightest star in the night sky.<br>
b)       That highway is the fastest way into town.
<br><br>
Both of these sentences are true in certain pragmatic contexts and not true in others. For example, while Sirius is the most luminous star as seen from Earth, this is merely due to its relative nearness to Earth (8.4 light years) as compared to most other stars. There are thousands of known stars which are larger (and inherently more luminous) than Sirius but are much further away from Earth. So Sentence (a) is true in a relative context but false in an absolute context. Similarly the highway in Sentence (b) may be the fastest way in most conditions, but if there is a traffic jam or an accident blocking the highway, or if one has access to a private helicopter, then the statement would be false. Therefore, it is only true in a narrow context determined by the pragmatics of the moment it is spoken. New Ithkuil allows speakers to specify whether a comparison is to be interpreted within the context-at-hand (relative comparison) or as an absolute statement irrespective of the context-at-hand.
<br><br>
There are nine comparison operators for the Ithkuil verb, called Levels, which specify the comparative relationship involved, e.g., same as, more than, less than, etc.  Relative Level is shown by the vocalic VN affix value in Slot VIII.  The nine VN values showing Phase are different than those showing Valence, Phase, or Effect above, i.e., showing Valence, Phase, Effect or Level via the VN affix value in Slot VIII are all mutually exclusive, meaning that if Slot VIII shows Level, it cannot show Valence, Phase or Effect.  (Note that it is possible to show these categories on a formative by other means, as will be detailed in the Chapter on Adjuncts.)  The nine Effects are described below, with examples of their use shown in Sec. 5.5.4.
<br>
In interpreting the meaning of the various Levels, the terms used in the formulas below refer to the following X-M-(Y) model, where M represents a verb or an adjectival description, X is the "subject" of the verb, and Y is the standard being compared to.
<table><tr><td>
Sue
</td><td>
dances as well as /
dances better than /
dances worse than
etc.
</td><td>
Mary
</td><td>
OR
</td><td>
Sue
</td><td>
is as smart
is smarter than
is less smart than
etc.
</td><td>
Mary
</td></tr><tr><td>
X
</td><td>
M
</td><td>
(Y)
</td><td>
OR
</td><td>
X
</td><td>
M
</td><td>
(Y)
</td></tr></table>
Note that the meaning of each Level allows for an interpretation in which there is no Y term so that the standard of comparison is a previous state of X, e.g., the difference between Sue dances better than Mary versus Sue dances better than before.
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level0" value="level0"></td>
                <th><label class="form-check-label" for="level0">Minimal</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel0" aria-expanded="false" aria-controls="alevel0">
            The comparison is minimally possible for the subject
            </button>
            <div id="alevel0" class="accordion-collapse collapse">
                X M ’s at its least possible / X is at its least M possible
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level1" value="level1"></td>
                <th><label class="form-check-label" for="level1">Subequative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel1" aria-expanded="false" aria-controls="alevel1">
            The standard of the comparison is less than or up to achievable for the subject
            </button>
            <div id="alevel1" class="accordion-collapse collapse">
                X M ’s less than or = to Y ( or than or equal to before) / X is less M than or = to Y / before
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level2" value="level2"></td>
                <th><label class="form-check-label" for="level2">Inferior</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel2" aria-expanded="false" aria-controls="alevel2">
            The comparison of the subject is the lowest ever recorded for the standard
            </button>
            <div id="alevel2" class="accordion-collapse collapse">
                X M’s the least (or is the least M) within/among Y (or ever)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level3" value="level3"></td>
                <th><label class="form-check-label" for="level3">Deficient</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel3" aria-expanded="false" aria-controls="alevel3">
            The comparison of the subject is below the standard
            </button>
            <div id="alevel3" class="accordion-collapse collapse">
                X M ’s less than Y ( or than before) / X is less M than Y ( or than before)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level4" value="level4"></td>
                <th><label class="form-check-label" for="level4">Equative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel4" aria-expanded="false" aria-controls="alevel4">
            The comparison is at the standard for the subject
            </button>
            <div id="alevel4" class="accordion-collapse collapse">
                X M ’s the same as Y ( or as before) / X is as M as Y ( or as before)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level5" value="level5"></td>
                <th><label class="form-check-label" for="level5">Surpassive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel5" aria-expanded="false" aria-controls="alevel5">
            The comparison of the subject is above the standard
            </button>
            <div id="alevel5" class="accordion-collapse collapse">
                X M ’s more than Y ( or than before) / X is more M than Y ( or than before)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level6" value="level6"></td>
                <th><label class="form-check-label" for="level6">Superlative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel6" aria-expanded="false" aria-controls="alevel6">
            The comparison of the subject is the highest ever recorded for the standard
            </button>
            <div id="alevel6" class="accordion-collapse collapse">
                X M’s the most (or is the most M) within/among Y (or ever)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level7" value="level7"></td>
                <th><label class="form-check-label" for="level7">Superequative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel7" aria-expanded="false" aria-controls="alevel7">
            The comparison of the subject can be at or above the standard
            </button>
            <div id="alevel7" class="accordion-collapse collapse">
                X M ’s more than or = to Y ( or than or equal to before) / X is more M than or = to Y / before
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level8" value="level8"></td>
                <th><label class="form-check-label" for="level8">Maximal</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#alevel8" aria-expanded="false" aria-controls="alevel8">
            The comparison is maximally possible for the subject
            </button>
            <div id="alevel8" class="accordion-collapse collapse">
                X M ’s at its most possible / X is at its most M possible
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let level = document.getElementsByName("level");
    for (let i = 0; i < 9; i++) {
        level[i].addEventListener('click', function() {
            levelModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        if (p2 == 0) {
            phase9_2a(0);
            return;
        }
        phase9_2b(0);
    });
}

function levelModifyer(i) {
    let levelBox = document.getElementById("bb8.1");
    let levelV = ["ao", "aö", "eo", "eö", "oë", "öe", "oe", "öa", "oa"];
    levelBox.textContent = levelV[i];
}

//Phase 9: 1e: Aspect
function phase9_1e(p2) {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aspectintro" aria-expanded="false" aria-controls="aspectintro">
            The Aspect of the word refers to how it related to the contextual present.
            </button>
            <div id="aspectintro" class="accordion-collapse collapse">
                Aspect provides detailed and specific temporal information about the verb, not in relation to the speaker’s present moment of utterance (as with Perspective in Sec. 3.3), but rather in relation to the contextual “present” of the act, condition, or event being spoken about. There are 36 aspects. For the most part, they translate various common adverbial phrases used in English.       
<br>
Aspect is shown by the VN vocalic affix in Slot VIII, but is immediately followed by a different CN consonantal affix value than for Valence, Phase, Effect, or Level.  It is this different set of CN affix values which distinguish the 36 VN Aspect affixes from the 36 VN affixes associated with Valence, Phase, Effect, and Level. The 36 Aspects are detailed below.
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect0" value="aspect0"></td>
                <th><label class="form-check-label" for="aspect0">Retrospective</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect0" aria-expanded="false" aria-controls="aaspect0">
            The action has been done
            </button>
            <div id="aaspect0" class="accordion-collapse collapse">
                This aspect operates in conjunction with Extension (see Sec. 3.4) to create various equivalents to Western tense categories. With the delimitive, the retrospective implies that a state/act/event/situation is now over or completed, thus translating the simple past tense of English or certain restricted uses of the English prsent perfect forms ‘has been’ or ‘has done’ as in I’ve done it. When used with the proximal, the retrospective implies the state/act/event/situation was occurring in the past but may still be occurring in the present, translatable as ‘has been (doing) and may still be (doing)’. With nomic and abstract perspectives, it adds a sense of ‘and it’s always been that way’ to the verb.  See Sec. 5.7 below for further specific combinations of the retrospective with other Extensions or Aspects.
<br><br>
‘My cousin studied the Ithkuil language.’ ‘There’s been singing going on for an hour.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect1" value="aspect1"></td>
                <th><label class="form-check-label" for="aspect1">Prospective</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect1" aria-expanded="false" aria-controls="aaspect1">
            The action will be done
            </button>
            <div id="aaspect1" class="accordion-collapse collapse">
                Like the retrospective above, this aspect operates in conjunction with Extension to create various equivalents to Western tense categories. With the delimitive, the prospective translates the simple future tense of English. When used with the proximal, the retrospective implies the state/act/event/situation will be occurring in the future and may already be occurring in the present, translatable as ‘will be/do and may already be (doing)’. With nomic and abstract perspectives, it adds a sense of ‘and will always be (doing)’ to the verb.  See Sec. 5.7 below for further specific combinations of the retrospective with other Extensions or Aspects.
<br><br>
‘My cousin will study the Ithkuil language.’ ‘The singing (you can hear now) will be going on for an hour.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect2" value="aspect2"></td>
                <th><label class="form-check-label" for="aspect2">Habitual</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect2" aria-expanded="false" aria-controls="aaspect2">
            The action is in a state of continuing
            </button>
            <div id="aaspect2" class="accordion-collapse collapse">
                This aspect conveys the idea of ‘always’ or ‘continues to’.  When combined with the retrospective aspect (from Sec. 5.6.1 above), the English ‘used to’ construction offers an equivalent translation, as in She used to come see me on Wednesdays. When combined with the prospective aspect (from Sec. 5.6.2 above), the translation becomes ‘will now be (doing)’.  See Sec. 5.7 below for further specific combinations of the habitual with other Extensions or Aspects.
<br><br>
‘My cousin is always studying the Ithkuil language.’ ‘The singing used to go on for an hour.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect3" value="aspect3"></td>
                <th><label class="form-check-label" for="aspect3">Progressive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect3" aria-expanded="false" aria-controls="aaspect3">
            The action is is currently occurring
            </button>
            <div id="aaspect3" class="accordion-collapse collapse">
                This aspect conveys the idea of an act in progress, similar to the English construction ‘in the midst of [verb] + ing’ or the use of the present participle in Spanish.
<br><br>
‘My cousin is studying the Ithkuil language (right now).’ ‘There’s singing going on (right now).’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect4" value="aspect4"></td>
                <th><label class="form-check-label" for="aspect4">Imminent</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect4" aria-expanded="false" aria-controls="aaspect4">
            The action will imminently occur
            </button>
            <div id="aaspect4" class="accordion-collapse collapse">
                Conveys that an action, state or event is imminent. Translates phrases such as ‘(just) about to’ or ‘on the verge of’ as in I think Carl is about to cry.
<br><br>
‘My cousin is about to say something in the Ithkuil language.’ ‘There’s singing about to begin.’ / ‘Someone is about to sing.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect5" value="aspect5"></td>
                <th><label class="form-check-label" for="aspect5">Precessive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect5" aria-expanded="false" aria-controls="aaspect5">
            The action has just occurred
            </button>
            <div id="aaspect5" class="accordion-collapse collapse">
                Conveys that an action, state or event has immediately preceded. Translates such phrases as ‘just’ or ‘just now,’ as in We just saw a clown in the toy store.
<br><br>
‘I just saw a clown at the school.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect6" value="aspect6"></td>
                <th><label class="form-check-label" for="aspect6">Regulative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect6" aria-expanded="false" aria-controls="aaspect6">
            Party/ies are engaged in the performance of the action
            </button>
            <div id="aaspect6" class="accordion-collapse collapse">
                Conveys the idea of participation or involvement in an action, state, or event over an amount of time extending from the past into the future relative to the contextual present. Translates English phrases such as ‘engaged in’ or ‘involved in’ as in Her husband is engaged in construction of the new bridge.
<br><br>
‘Clowns have been busy corrupting children everywhere.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect7" value="aspect7"></td>
                <th><label class="form-check-label" for="aspect7">Summative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect7" aria-expanded="false" aria-controls="aaspect7">
            The action has already been performed
            </button>
            <div id="aaspect7" class="accordion-collapse collapse">
                Translates English ‘...(have) already...’, as in The children have already chosen their clown costumes, or Mrs. Beastly already owns three donut shops.  When negated, the English translation becomes ‘...not (as) yet...’, as in I haven’t yet decided which poison to use.
<br><br>
‘The clowns have already finished eating breakfast.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect8" value="aspect8"></td>
                <th><label class="form-check-label" for="aspect8">Anticipatory</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect8" aria-expanded="false" aria-controls="aaspect8">
            The action has not yet been performed
            </button>
            <div id="aaspect8" class="accordion-collapse collapse">
                This aspect translates English ‘...have yet to (begin) [verb](-ing)’, as in I’ve yet to meet him or She has yet to begin dancing.  Note that due to the peculiarities of English, use of the ATP aspect can sometimes be translated into a negative English sentence, as shown by the varying traslations of the following example:
<br><br>
‘The clowns have yet to eat breakfast.’ / ‘The clowns haven’t yet eaten breakfast.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect9" value="aspect9"></td>
                <th><label class="form-check-label" for="aspect9">Resumptive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect9" aria-expanded="false" aria-controls="aaspect9">
            The action is resumed
            </button>
            <div id="aaspect9" class="accordion-collapse collapse">
                Conveys the idea of an act, state, or event resuming after having previously ceased, as in The girl resumed singing, or He is starting to laugh again.
<br><br>
‘The clowns resumed eating breakfast.’ / ‘The clowns went back to eating breakfast.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect10" value="aspect10"></td>
                <th><label class="form-check-label" for="aspect10">Cessative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect10" aria-expanded="false" aria-controls="aaspect10">
            The action has ceased
            </button>
            <div id="aaspect10" class="accordion-collapse collapse">
                Conveys the idea of cessation of an event, state or action. Translates English phrases such as ‘stop,’ ‘discontinue,’ or ‘cease,’ as in They stopped dancing at midnight.
<br><br>
‘The clowns stopped/ceased eating breakfast.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect11" value="aspect11"></td>
                <th><label class="form-check-label" for="aspect11">Pausal</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect11" aria-expanded="false" aria-controls="aaspect11">
            The action has paused
            </button>
            <div id="aaspect11" class="accordion-collapse collapse">
                Indicates a pause in an action, state or event, with an implied intention to resume. Translates phrases such as ‘take a break from’ or ‘pause in’ as in Mother took a break from cleaning to gossip with her friends.
<br><br>
‘The clowns paused in eating breakfast.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect12" value="aspect12"></td>
                <th><label class="form-check-label" for="aspect12">Regressive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect12" aria-expanded="false" aria-controls="aaspect12">
            After a hiatus caused by an intervening event, the action has resumed
            </button>
            <div id="aaspect12" class="accordion-collapse collapse">
                Conveys the idea of a return to an original or previous action, state or event after a long hiatus involving an intervening change of state or situation, as translated by the phrase ‘return to.’ The regressive should be distinguished from the resumptive above, which merely implies the restarting after a stop or pause without an intervening change of state or situation. An example would be Mr. Yates returned to golf after recovering from his stroke.
<br><br>
‘After recovering from an illness, the clown got back to studying poisons.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect13" value="aspect13"></td>
                <th><label class="form-check-label" for="aspect13">Preclusive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect13" aria-expanded="false" aria-controls="aaspect13">
            All steps of the action have been performed together
            </button>
            <div id="aaspect13" class="accordion-collapse collapse">
                Conveys the fact that an action, state, or event takes place from inception to conclusion all in one contextual segment, translating such phrases as ‘all at once,’ ‘all in one go,’ ‘without stopping,’ etc. as in Walter drank the entire bottle in one gulp.
<br><br>
‘The bird swallowed the worm whole.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect14" value="aspect14"></td>
                <th><label class="form-check-label" for="aspect14">Continuative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect14" aria-expanded="false" aria-controls="aaspect14">
            The action is still continuing
            </button>
            <div id="aaspect14" class="accordion-collapse collapse">
                Conveys the idea that an action, event, or state continues on. Translates phrases such as ‘keep on,’ ‘still,’ ‘stay,’ ‘yet,’ etc. When used in a negative sentence, conveys the idea of English ‘no longer’ or ‘not anymore’ as in She kept on singing, You’re still staring at me, Sam no longer loves you / Sam doesn’t love you anymore.
<br><br>
‘There’s still the sound of singing going on.’ / ‘The sound of singing is still there.’ ‘My cousin no longer studies the Ithkuil language.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect15" value="aspect15"></td>
                <th><label class="form-check-label" for="aspect15">Incessative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect15" aria-expanded="false" aria-controls="aaspect15">
            The action continues without stopping
            </button>
            <div id="aaspect15" class="accordion-collapse collapse">
                Conveys that an action, state or event continues on without stopping. Translates such English adverbials as ‘…on and on’ or ‘…away’ as in They danced the night away or They’ve been battling on and on since last year.
<br><br>
‘The clown keeps prattling on and on.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect16" value="aspect16"></td>
                <th><label class="form-check-label" for="aspect16">Experiential</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect16" aria-expanded="false" aria-controls="aaspect16">
            The action occurs at some point in one's experience
            </button>
            <div id="aaspect16" class="accordion-collapse collapse">
                Translates English ‘ever’ in the sense of ‘within the realm of one’s experience’ or ‘at some point in one’s experience,’ as in Does he ever shut up? Note the EXPERIENTIAL does not equate to ‘ever’ when it means ‘always,’ as in Ever does he seek his destiny nor as an adverb of mere emphasis as in Was she ever tired.
<br><br>
‘Have you ever seen a clown at the school?’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect17" value="aspect17"></td>
                <th><label class="form-check-label" for="aspect17">Interruptive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect17" aria-expanded="false" aria-controls="aaspect17">
            The action continued until being interrupted
            </button>
            <div id="aaspect17" class="accordion-collapse collapse">
                Translates English ‘to get interrupted while X-ing’ or ‘to X only so far or so much before having to stop’, as in I had to/was forced to stop painting the portrait, or Myrtle tried to stop the clowns’ indoctrination of children.
<br><br>
‘The fortune-telling was interrupted by my arrival.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect18" value="aspect18"></td>
                <th><label class="form-check-label" for="aspect18">Preemptive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect18" aria-expanded="false" aria-controls="aaspect18">
            The action finally occurred
            </button>
            <div id="aaspect18" class="accordion-collapse collapse">
                Emphasizes the singularity and initial occurrence an action, state or event, as translated by such English phrases as ‘for once’ or ‘just once,’ as well as the anticipation preceding a long-expected situation, as translated by phrases such as ‘at last,’ ‘after all this time,’ ‘finally,’ and ‘for the first time.’
<br><br>
‘The priest finally lost his virginity.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect19" value="aspect19"></td>
                <th><label class="form-check-label" for="aspect19">Climactic</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect19" aria-expanded="false" aria-controls="aaspect19">
            The action has occurred for the final time
            </button>
            <div id="aaspect19" class="accordion-collapse collapse">
                Emphasizes the finality of an action, state or event, as translated by such English phrases as ‘once and for all’ or ‘for the last time.’
<br><br>
‘You have insulted me for the last time!’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect20" value="aspect20"></td>
                <th><label class="form-check-label" for="aspect20">Dilatory</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect20" aria-expanded="false" aria-controls="aaspect20">
            The finishing of the action was delayed
            </button>
            <div id="aaspect20" class="accordion-collapse collapse">
                Translates English ‘(be) long-delay(ed) in being/doing X’, as in They took their time in herding the cats, or Try to delay fixing the Clown Car as long as you can.
<br><br>
‘It certainly has taken me a long time to find you.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect21" value="aspect21"></td>
                <th><label class="form-check-label" for="aspect21">Temporary</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect21" aria-expanded="false" aria-controls="aaspect21">
            The action only applies temporarily
            </button>
            <div id="aaspect21" class="accordion-collapse collapse">
                Conveys that an action, state or event is being considered or is applicable only to the present subjective context or range of the contextual present, as translated by phrases such as ‘for the time being’ or ‘but only for the moment’ or ‘for now’ as in This will be sufficient for now or For the time being you’ll have to drink water.
<br><br>
‘The school is free of clowns for the time being.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect22" value="aspect22"></td>
                <th><label class="form-check-label" for="aspect22">Expenditive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect22" aria-expanded="false" aria-controls="aaspect22">
            The action consumes all of the performer’s time
            </button>
            <div id="aaspect22" class="accordion-collapse collapse">
                Conveys an all-consuming action, state, or event which interferes with or prevents other events from occurring. It translates English phrases such as ‘spend one’s time’ or ‘away’ as in Mother spends her life worrying or He’s pining away.
<br><br>
‘He wastes his time pondering the futility and meaninglessness of existence.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect23" value="aspect23"></td>
                <th><label class="form-check-label" for="aspect23">Limitive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect23" aria-expanded="false" aria-controls="aaspect23">
            The action was performed just in time
            </button>
            <div id="aaspect23" class="accordion-collapse collapse">
                Translates English ‘to be/do X (just) in time’ indicating an act/event that culminates an anticipatory context.  Examples:  We arrived just in time to see the launch, or The children barely submitted in time their entrance application to clown school.
<br><br>
‘We left just in time to avoid being turned into clowns.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect24" value="aspect24"></td>
                <th><label class="form-check-label" for="aspect24">Expeditive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect24" aria-expanded="false" aria-controls="aaspect24">
            The action was performed in a hurry
            </button>
            <div id="aaspect24" class="accordion-collapse collapse">
                Conveys a sense of haste associated with an action or event. Translates English ‘hurry (up)’ as in Hurry up and finish or They ate in a hurry.
<br><br>
‘They had sex in a hurry.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect25" value="aspect25"></td>
                <th><label class="form-check-label" for="aspect25">Protractive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect25" aria-expanded="false" aria-controls="aaspect25">
            The action has been occurring for a long period of time
            </button>
            <div id="aaspect25" class="accordion-collapse collapse">
                Conveys that an action, state or event takes place over a long period of time. If used with the PUNCTUAL phase, or with formatives describing naturally brief durations, the PROTRACTIVE conveys the idea of the act or event being long-delayed. Example usages: It rained for quite a while, We shared a long kiss, That slap to his face was a long time coming.
<br><br>
‘It’s been raining for quite a while.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect26" value="aspect26"></td>
                <th><label class="form-check-label" for="aspect26">Preparatory</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect26" aria-expanded="false" aria-controls="aaspect26">
            The action was done in preparation for another action
            </button>
            <div id="aaspect26" class="accordion-collapse collapse">
                Conveys that an action, state or event exists or takes place in advance of another.  Translates English  ‘to be/do X in advance’, ‘to be/do X in preparation for a future situation’.  Examples:  Mr. Blathermot set the traps for the clowns’ arrival, or Knowing his new bride was a stickler for hygiene, Adelbert performed his wedding night ablutions meticulously.
<br><br>
‘The clowns planned the attack in advance.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect27" value="aspect27"></td>
                <th><label class="form-check-label" for="aspect27">Disclusive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect27" aria-expanded="false" aria-controls="aaspect27">
            The action reveals a piece of information
            </button>
            <div id="aaspect27" class="accordion-collapse collapse">
                Focuses on the revelatory nature of an action, state or event, translating phrases such as ‘turn out to be,’ ‘turn out that…’ and ‘be revealed that….’
<br><br>
‘It turns out my cousin hasn’t studied the Ithkuil language at all.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect28" value="aspect28"></td>
                <th><label class="form-check-label" for="aspect28">Conclusive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect28" aria-expanded="false" aria-controls="aaspect28">
            The attached statement is the direct outcome of the action
            </button>
            <div id="aaspect28" class="accordion-collapse collapse">
                Conveys the direct outcome of an action, state or event within the short-term context of the situation at hand. Translates phrases such as ‘end up…, come to, reach the point where,’ as in I ended up crashing the car or He drank to the point where he passed out.
<br><br>
‘We’ve ended up on the Clown Planet.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect29" value="aspect29"></td>
                <th><label class="form-check-label" for="aspect29">Culminative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect29" aria-expanded="false" aria-controls="aaspect29">
            The action is the result of a long set of steps
            </button>
            <div id="aaspect29" class="accordion-collapse collapse">
                Similar to the conclusive above, but with a focus on the eventual, long-term outcome over an extended period of time or through a series of developmental steps. Compare the following examples with the conclusive aspect above: In the end, I’ll have to leave town; Things got to the point where the mayor got involved; Eventually, they fell in love.
<br><br>
‘We eventually wound up on the Clown Planet.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect30" value="aspect30"></td>
                <th><label class="form-check-label" for="aspect30">Intermediative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect30" aria-expanded="false" aria-controls="aaspect30">
            The action occurred at some point during another event
            </button>
            <div id="aaspect30" class="accordion-collapse collapse">
                Conveys the idea that the action, state, or event takes place at some point along the timeline of, or within the duration of, another action, state, event, or background context, as translated by the phrases ‘at some point’ or ‘somewhere along the way….’
<br><br>
‘Somewhere along the way I lost my way.’ [literally-speaking:  i.e., I lost the ability to stay on a physical course of travel.] ‘Somewhere along the way I lost my way.’ [figuratively-speaking: i.e., I lost my capacity for self-determination.]
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect31" value="aspect31"></td>
                <th><label class="form-check-label" for="aspect31">Tardative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect31" aria-expanded="false" aria-controls="aaspect31">
            The action loses intensity over time
            </button>
            <div id="aaspect31" class="accordion-collapse collapse">
                Conveys the idea that an action, state, or event lessens, dwindles, or slackens in energy, intensity, or effect, impliedly by exhaustion of the active source of energy or agency, or by dissipation of the foundational context involved. Translates such phrases as ‘to get tired of,’ ‘peter out,’ ‘trail off,’ etc.
<br><br>
‘My zest for life wanes as the years go by.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect32" value="aspect32"></td>
                <th><label class="form-check-label" for="aspect32">Transitional</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect32" aria-expanded="false" aria-controls="aaspect32">
            The action is the first step in a preparatory process
            </button>
            <div id="aaspect32" class="accordion-collapse collapse">
                Focuses on the initial stage of preparation, adjustment, or accustomization to an action, state or event, translated by phrases such as ‘take up,’ ‘start to,’ etc. implying a long-term process of initialization, as in I’m planning to take up golf.
<br><br>
‘My cousin has taken up clown-hood as a pastime.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect33" value="aspect33"></td>
                <th><label class="form-check-label" for="aspect33">Intercommutative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect33" aria-expanded="false" aria-controls="aaspect33">
            The action is done in reciprocation
            </button>
            <div id="aaspect33" class="accordion-collapse collapse">
                Conveys the idea of “sequential reciprocity,” meaning that the action or event is a consequent reciprocation triggered by, or in reaction to, an initiating action or event. It translates the English verbal particle ‘back’ as in The boy threw it back or She stared back at the men ogling her.
<br><br>
‘The child couldn’t help but stare back at the clown with curiosity.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect34" value="aspect34"></td>
                <th><label class="form-check-label" for="aspect34">Motive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect34" aria-expanded="false" aria-controls="aaspect34">
            Participation in the action requires that party/ies be absent from the present context
            </button>
            <div id="aaspect34" class="accordion-collapse collapse">
                Conveys that an action, state or event involves physical removal or absence of the participant from the present context of discourse. Translates such phrases as ‘be off …-ing’ or ‘go off to …’ as in Dad’s off hunting or They went off to cavort with the clowns.
<br><br>
‘Let’s head off to the Clown Planet!’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect35" value="aspect35"></td>
                <th><label class="form-check-label" for="aspect35">Sequential</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aaspect35" aria-expanded="false" aria-controls="aaspect35">
            The action is a set of identical instances of one action, that together progress along some goal
            </button>
            <div id="aaspect35" class="accordion-collapse collapse">
                This aspect conveys the idea a “sequential progressive” in which a series of contextually identical instances is seen as comprising a single event, usually with an implied culmination point. It translates the English use of ‘off’ as in He's checking off each item as it is inventoried, or The sheep died off from the disease.
<br><br>
‘I checked off each item on the list one by one.’
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let aspect = document.getElementsByName("aspect");
    for (let i = 0; i < 36; i++) {
        aspect[i].addEventListener('click', function() {
            aspectModifyer(i);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        if (p2 == 0) {
            phase9_2a(1);
            return;
        }
        phase9_2b(1);
    });
}

function aspectModifyer(i) {
    let aspectBox = document.getElementById("bb8.1");
    let aspectV = ["a", "ä", "e", "i", "ëi", "ö", "o", "ü", "u",
        "ai", "au", "ei", "eu", "ëu", "ou", "oi", "iu", "ui",
        "ia", "ie", "io", "iö", "eë", "uö", "uo", "ue", "ua",
        "ao", "aö", "eo", "eö", "oë", "öe", "oe", "öa", "oa"
    ];
    aspectBox.textContent = aspectV[i];
}

//Phase 9: 2a: Mood
function phase9_2a(aspect) {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#moodintro" aria-expanded="false" aria-controls="moodintro">
            The Mood of a word demonstrates whether the speaker is sure of the factuality of the statement, and how true presumptions to the statement are.
            </button>
            <div id="moodintro" class="accordion-collapse collapse">
                Most languages have a morphological category for verbs known as “mood,” serving to indicate specific attitudes or perspectives on the act, condition, or event, or the degree of factuality involved. Example moods common to Western languages include the indicative (factual utterances), subjunctive (showing doubt or probability, expressed by ‘may/might’ in English), imperative (indicating commands, e.g., Go now!, Sing it for us! ), conditional (expressing hypotheticals, e.g., She would travel if she could), optative (indicating wishes, hopes, expectations, e.g., I wish he’d go, I expect him to be here), and hortative (indicating exhortations, e.g., May he live 100 years! Let them see for themselves!).
<br>
In New Ithkuil, moods simply convey a two-fold distinction as to whether the factuality of an utterance is certain or uncertain, combined with a three-way distinction as to whether the factuality of an explicit or implicit assumption underlying the utterance (i.e., a presupposition) is true, false, or unknown. This twofold by threefold matrix renders a total of six moods:  the factual, subjunctive, assumptive, speculative, counterfactive, and hypothetical, explained below.
<br>
Mood is shown via the CN affix in Slot VIII, immediately following the VN affix. Note that this is the same affix that shows Case-Scope in nominal formatives (i.e., nouns), as already described in Sec. 4.10.  The determination as to whether a formative is a noun or verb can be made by its syllabic stress pattern.  For our purposes here, verbal formatives where the CN affix in Slot VIII shows Mood will always be stressed on the final syllable of the word.  This is explained in detail in Sec. 6.2.1 on Relation.
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood0" value="mood0"></td>
                <th><label class="form-check-label" for="mood0">Factual</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#amood0" aria-expanded="false" aria-controls="amood0">
            The statement is certain and any underlying presumption are true
            </button>
            <div id="amood0" class="accordion-collapse collapse">
                The factual mood is the default mood and is unmarked if Slot VIII is otherwise unfilled/unmarked.  Otherwise, it is marked by the CN affix -h- in Slot VIII.   The factual mood signifies that the factuality of the speaker’s statement is certain and that there either is no underlying presupposition to the statement, or if there is, its factuality is also certain or has no bearing on the factuality of the statement. Examples:
<br><br>
‘Their kids are ill’. [i.e., it is known he has kids and it is known they are ill] ‘She and I are (planning on) taking a walk later on’. [i.e., it is our intention and we have the opportunity to do so] ‘His wife’s clothes are inside-out.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood1" value="mood1"></td>
                <th><label class="form-check-label" for="mood1">Subjunctive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#amood1" aria-expanded="false" aria-controls="amood1">
            The statement is uncertain, but the underlying presumptions are certain
            </button>
            <div id="amood1" class="accordion-collapse collapse">
                The subjunctive mood is marked by the CN affix -hl- in Slot VIII.  It indicates that the factuality of an explicit or implicit presupposition underlying the statement is certain, but the factuality of the speaker’s statement itself is questionable or uncertain, the specific nuance of factuality intended being subject to the particular Bias and Validation associated with the verb. Corresponds roughly with English ‘may,’ ‘maybe’ or ‘might,’ with the added distinction that an explicit or implicit (i.e., underlying) presupposition is true. Examples:
<br><br>
‘Maybe his kids are ill.’ [i.e., it is known that he has kids but it is not known whether they are ill] ‘She and I may take a walk later on.’ [i.e., it is known that the opportunity to do so will arise, but it is uncertain whether we will choose to] ‘His wife’s clothes may be inside-out.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood2" value="mood2"></td>
                <th><label class="form-check-label" for="mood2">Assumptive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#amood2" aria-expanded="false" aria-controls="amood2">
            Whether the statement will be true or not depends on the currently unknown underlying conditions
            </button>
            <div id="amood2" class="accordion-collapse collapse">
                The ASSUMPTIVE mood is marked by the CN affix -hr- in Slot VIII.  It functions identically to the FACTUAL except that the factuality of an underlying presupposition is unknown. It therefore conveys an act, state, or event whose factuality is dependent on whether something else is factual, thus corresponding to certain usages of English ‘maybe’ and ‘will’ (where ‘will’ primarily conveys possibility, not future tense). As with all moods, the specific translation is subject to the particular Bias and Validation associated with the verb. Examples:
<br><br>
‘His kids’ll be ill OR If he has kids, they are ill.’ [i.e., it is unknown whether he has kids, but if he does, they are certainly ill.] ‘She and I will take a walk later on’ [i.e., if we can] OR ‘We intend to take a walk’. [i.e., but we don’t know if we’ll be able to] ‘If he has a wife her clothes are inside-out.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood3" value="mood3"></td>
                <th><label class="form-check-label" for="mood3">Speculative</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#amood3" aria-expanded="false" aria-controls="amood3">
            The underlying conditions are of unknown status, and if true, the statement would still be uncertain
            </button>
            <div id="amood3" class="accordion-collapse collapse">
                The speculative mood is marked by the CN affix -hm- in Slot VIII.  It indicates that the factuality of both the presupposition and the statement itself are unknown. Its translation into English is dependent on the specific context, sometimes corresponding to ‘may,’ ‘maybe’ or ‘might,’ and at other times corresponding to the auxiliary ‘would.’ Compare the examples below to those above:
<br><br>
‘Maybe his kids are ill.’  [i.e., it is unknown if he has kids but if he does, they may be ill] ‘She and I may take a walk later on.’  [i.e., it is unknown whether we will have the opportunity to do so, and even if we do, it is uncertain whether we will choose to] ‘If he has a wife her clothes may be inside-out.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood4" value="mood4"></td>
                <th><label class="form-check-label" for="mood4">Counterfactive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#amood4" aria-expanded="false" aria-controls="amood4">
            The underlying conditions are false but if they were true, the statement would be true
            </button>
            <div id="amood4" class="accordion-collapse collapse">
                The counterfactive mood is marked by the CN affix -hn- in Slot VIII.  It indicates that the factuality of the underlying presupposition is false or unreal but that the factuality of the statement would otherwise be true. It thus corresponds to the English construction of auxiliary ‘would’ or ‘would have’ in its use to show counterfactuality (i.e., what would have been if a false presupposition had been true). Again, the specific translation is subject to the particular Bias and Validation associated with the verb. Compare the examples below to those above.
<br><br>
‘His kids would be (would have been) ill.’  [i.e., if he had kids they would be ill, but he doesn’t] ‘She and I would take (would have taken) a walk later on.’  [i.e., it is our intention but we won’t have the opportunity] ‘If he were to have a wife her clothes would be inside-out.’
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood5" value="mood5"></td>
                <th><label class="form-check-label" for="mood5">Hypothetical</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#amood5" aria-expanded="false" aria-controls="amood5">
            The underlying conditions are false, and even if they were true, it is unknown whether or not the statement would be true
            </button>
            <div id="amood5" class="accordion-collapse collapse">
                The hypothetical mood is marked by the CN affix -hň- in Slot VIII.  It indicates that the factuality of the underlying presupposition is false or unreal and that the factuality of the statement itself would nevertheless be uncertain even if the underlying presupposition were true.  It thus corresponds to the English construction of auxiliary ‘might have’ in its use to show possible counterfactuality (i.e., what might have been if a false presupposition had been true). Again, the specific translation is subject to the particular Bias and Validation associated with the verb. Compare the examples below to those above.
<br><br>
‘His kids might’ve been ill.’ [i.e., if he had kids, but he doesn’t, so we’ll never know] ‘She and I might’ve taken a walk later on.’ [i.e., but we won’t have the opportunity, so the decision whether to do so is moot]. ‘If he were to have a wife her clothes might be inside-out.’ [i.e., but he doesn’t have a wife, so whether her clothes would or wouldn’t be wet is moot]
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let mood = document.getElementsByName("mood");
    for (let i = 0; i < 6; i++) {
        mood[i].addEventListener('click', function() {
            moodModifyer(i, aspect);
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase10);
}

function moodModifyer(i, aspect) {
    let moodBox = document.getElementById("bb8.2");
    let vowel = document.getElementById("bb8.1").textContent;
    if (vowel == "" && i == 0) {
        moodBox.textContent = "";
        return;
    }
    let moodC = []
    if (aspect == 0) {
        moodC = ["h", "hl", "hr", "hm", "hn", "hň"];
    }
    else {
        moodC = ["w", "hw", "hrw", "hmv", "hnv", "hňv"]
    }
    moodBox.textContent = moodC[i];
}

//Phase 9: 2b: Case-Scope
function phase9_2b(aspect) {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#casescopeintro" aria-expanded="false" aria-controls="casescopeintro">
            The Case-Scope of your word shows what effect the case used by the word has on adjacent words.
            </button>
            <div id="casescopeintro" class="accordion-collapse collapse">
                Formatives showing Case use the Case-Scope affix CN in Slot VIII to indicate the scope of the case-marked formative over adjacent formatives.  This is useful when there is a string of cases modifying another “base” formative; CN specifies which has scope over which other formative. 
<br>
Note that the CN affix in Slot VIII is the same affix that shows Mood in verbal formatives (i.e., verbs), described in Sec. 5.2.  The determination as to whether a formative is a noun or verb can be made by its syllabic stress pattern.  In contrast to verbal formatives which are stressed on the final syllable of the word, nominal formatives are stressed on the penultimate (i.e., second-to-last) syllable, and framed verbal formatives are stressed on the antepenultimate (third-to last) syllable. Only the latter two show Case-Scope in slot VIII.  This is explained in detail in Sec. 6.2.1.
<br><br>
SPECIAL NOTE:  A noun in one of the Appositive or Relational Cases adjacent to another noun operates as an exception to the above rules.  Because such Appositive or Relational nouns naturally associate with an adjacent noun, default zero-marking on such a noun will be assumed to convey CCP status if the Appositive/Associative/Relational noun is the first of a pair of nouns, or CCV if it is the second of the pair.  If there are three consecutive zero-marked Appositive/Relational formatives, the first noun will be assumed to convey CCP status, while the other two have CCV status.
            </div>
        </div>
    </div>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope0" value="cscope0"></td>
                <th><label class="form-check-label" for="cscope0">Natural</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acasescope0" aria-expanded="false" aria-controls="acasescope0">
            The case is given by another word, or otherwise, this is the main subject of the verb. If you chose a case of the Relational or Appositive cases, this scope should be selected
            </button>
            <div id="acasescope0" class="accordion-collapse collapse">
                X’s case is governed by the noun-case of the formative marked CN = -hl-/-hw-; in the absence of such, X’s case is associated with the main verb (or framed verb if within a case-frame)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope1" value="cscope1"></td>
                <th><label class="form-check-label" for="cscope1">Antecedent</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acasescope1" aria-expanded="false" aria-controls="acasescope1">
            The case of the word applies to all other unmarked words
            </button>
            <div id="acasescope1" class="accordion-collapse collapse">
                X is the “head” whose case governs all CN-unmarked nouns in the clause (or nouns marked with CN = -h- or-w-/y-)
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope2" value="cscope2"></td>
                <th><label class="form-check-label" for="cscope2">Subaltern</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acasescope2" aria-expanded="false" aria-controls="acasescope2">
            The clauses of words with the Qualifier case-scope refer to this
            </button>
            <div id="acasescope2" class="accordion-collapse collapse">
                X is the formative to which formatives in the clause marked with CN = -hm-/-hmw- are associated
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope3" value="cscope3"></td>
                <th><label class="form-check-label" for="cscope3">Qualifier</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acasescope3" aria-expanded="false" aria-controls="acasescope3">
            This word refers to words with the Subaltern case-scope
            </button>
            <div id="acasescope3" class="accordion-collapse collapse">
                X is associated by noun-case to the formative marked by CN = -hr-/-hrw-
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope4" value="cscope4"></td>
                <th><label class="form-check-label" for="cscope4">Precedent</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acasescope4" aria-expanded="false" aria-controls="acasescope4">
            The case of this word associates only with the immediate next word
            </button>
            <div id="acasescope4" class="accordion-collapse collapse">
                X’s noun-case associates only with the immediately following formative
            </div>
        </div>
    </div>
</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope5" value="cscope5"></td>
                <th><label class="form-check-label" for="cscope5">Successive</label></th>
<td>
<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#acasescope5" aria-expanded="false" aria-controls="acasescope5">
            The case of this word associates only with the immediately previous word
            </button>
            <div id="acasescope5" class="accordion-collapse collapse">
                X’s noun-case associates only with the immediately preceding formative
            </div>
        </div>
    </div>
</td>
            </tr>
        </table>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let cscope = document.getElementsByName("cscope");
    for (let i = 0; i < 6; i++) {
        cscope[i].addEventListener('click', function() {
            moodModifyer(i, aspect);// has the same inserts as case-scope
        });
    }
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase10);
}

//Phase 10: Affix(es)
function phase10() {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<p>Now, you can add additional affixes to give more information about the scene described by your word. The list of affixes can be found <a target="_blank" href="https://ithkuil.net/newithkuil_affixes.pdf">here</a>.</p>`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#affixesintro" aria-expanded="false" aria-controls="affixesintro">
            <p>If you've chosen an affix that you want to add, enter it below:</p>
            </button>
            <div id="affixesintro" class="accordion-collapse collapse">
                Up to this point, the morpho-phonological Slots of formative have each contained a mandatory affix (although some of these affixes can be elided in certain circumstances).  However, Slots V and VII are different, in that they contain optional affixes which can be agglutinated (i.e., multiple affixes sequentially strung together).
                <br>
                The last row of values in the table above is termed “Degree Zero”, indicating an unspecified degree and refers to the affix’s general semantic concept as a whole.  Note that even though a Degree Zero form technically exists for all affixes, not all affixes will utilize it if the semantics of the particular affix do not make for a coherent interpretation of a Degree Zero value.
                <br><br>
                All VXCS affixes have nine different degrees (plus a “degree-less” “zero” form).  The nine degrees are used to create a range or gradient-like spectrum of meanings of seven different types.  For the purposes of grammatical notation, the degree of an affix is shown as a number 0 through 9 with a preceding slash, immediately following the V-marker (with its affix-type shown as a subscript) and the specific CS consonantal form, VXCS/#, e.g., -V2g/7.  The gradient types are explained below.
<br><br>
<ul><li>
Gradient Type 0 (Zero):  No gradient pattern.  The nine degrees of the affix do not manifest any particular hierarchical semantic gradient.  Affixes of Gradient Type 0 are either a single sibilant (whether a fricative or affricate), a sibilant + stop, a sibilant + fricative (other than -ç-, -x-, or -h-), or a bi-consonantal form ending in a sibilant, e.g., -s, -č, -sk, -gz, -jd.</li><li>
Gradient Type A1:  A bivalent zero-to-one gradient.  Degree 1 signifies one extreme of a gradient spectrum/range of meaning (whether minimal or maximal) while Degree 9 signifies the other extreme (whether minimal or maximal).  Degrees 2 through 8 cumulatively add (or subtract) an amount of the concept associated with the affix.  Gradient Type A1 affixes consist of a a bi- or tri-consonantal  form beginning with -r or -ř, e.g., -rt, -řn, -rks.</li><li>
Gradient Type A2:  A bivalent “zero-to-one” spectrum-like gradient like Type A1 where Degrees 1 and 9 convey sufficiency connotations of “too little X” and “too much X”.  Gradient Type D affixes consist of or end in -h (except -rh and -řh, which are Type A1).</li><li>
Gradient Type B:  A “three-by-three” gradient pattern.  Degrees 1 through 3 signify a spectrum or range involving one sub-parameter, Degrees 4 through 6 signify the same spectrum/range under a different sub-parameter, and Degrees 7 through 9 signify the same spectrum/range under a third sub-parameter.  Gradient Type B affixes consist of at least two consonants and always begin or end with -ç-.</li><li>
Gradient Type C:  A “one-by-two” or “oscillating” gradient.  Degree 1 represents one extreme of a spectrum/range which increases/decreases to the other extreme of the spectrum/range usually represented by Degree 4, while Degrees 6 through 9 cycle back through the same values but with a different sub-parameter operating orthogonally to Degrees 1 through 4.  Degree 5 usually represents a neutral or meta-level value associated with the semantic concept of the affix.  Gradient Type C affixes consist of or end in -ř.</li><li>
Gradient Type D1:  A trivalent “-1 to zero to +1” gradient.  Degrees 1 and 9 represent opposite (or complementary) extremes of a spectrum/range while Degree 5 (sometimes Degree 4 or 6) represents a “mid-point” signifying a standard, normal, commonplace, neutral, zero, or baseline value.  This is the most common type of affix.  Any consonant-form that does not phonologically conform to the other types is a Gradient Type D1 affix.</li><li>
Gradient Type D2:  A trivalent “-1 to zero to +1” gradient like Type D1 where Degrees 1 and 9 convey sufficiency connotations of “too little X” and “too much X”, where the operating sufficiency parameter is excessivesness (or the lack thereof).  Gradient Type D2 affixes either end in (or consist of) -x, or consist of two or more consonants ending in -m.  </li></ul>
            </div>
        </div>
    </div>
    <form>
        <input type="text" class="form-control" id="affix" placeholder="-xmpl"><br><br>
        <p>You can choose one of the degrees given for the affix in the document to interpret the affix, or choose degree 0 if you want to indicate the entire overall concept of the affix, in situations where it would make sense.</p>
            <input type="radio" class="form-check-input" name="degree" id="degree0" value="degree0"><label class="form-check-label" for="degree0">0</label>
            <input type="radio" class="form-check-input" name="degree" id="degree1" value="degree1"><label class="form-check-label" for="degree1">1</label>
            <input type="radio" class="form-check-input" name="degree" id="degree2" value="degree2"><label class="form-check-label" for="degree2">2</label>
            <input type="radio" class="form-check-input" name="degree" id="degree3" value="degree3"><label class="form-check-label" for="degree3">3</label>
            <input type="radio" class="form-check-input" name="degree" id="degree4" value="degree4"><label class="form-check-label" for="degree4">4</label>
            <input type="radio" class="form-check-input" name="degree" id="degree5" value="degree5"><label class="form-check-label" for="degree5">5</label>
            <input type="radio" class="form-check-input" name="degree" id="degree6" value="degree6"><label class="form-check-label" for="degree6">6</label>
            <input type="radio" class="form-check-input" name="degree" id="degree7" value="degree7"><label class="form-check-label" for="degree7">7</label>
            <input type="radio" class="form-check-input" name="degree" id="degree8" value="degree8"><label class="form-check-label" for="degree8">8</label>
            <input type="radio" class="form-check-input" name="degree" id="degree9" value="degree9"><label class="form-check-label" for="degree9">9</label><br><br>
        <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#affixtypeintro" aria-expanded="false" aria-controls="affixtypeintro">
            <p>Then, choose the type of the affix:</p>
            </button>
            <div id="affixtypeintro" class="accordion-collapse collapse">     
Each VXCS affix comes in three types, numbered 1, 2, and 3, indicated by variances in the initial vocalic component of the suffix.  For the purposes of grammatical notation, the degree of an affix is shown as a subscript to the vocalic V-marker of an affix (i.e., it replaces the subscript-x in the notation VXCS, e.g., -V2g/7). 
<br>
Use of the Type-1 version of a suffix caries a mere circumstantial meaning applicable to the context at hand in a subjectively incidental, happenstance, temporary, or informal manner, whereas the Type-2 version of a suffix implies a derivational meaning which can entail lexical differences when translating into English.
<br>
For example, the Type-1 suffix -urx, i.e., -V1rx/9, and its Type-2 counterpart -uirx , i.e., -V2rx/9, which both mean ‘exactly similar to…/indistinguishable from/identical…,’ the difference in usage being that the Type-1 suffix conveys merely a circumstantial or incidental similarity, while the Type-2 suffix implies that the similarity is an integral aspect of the word. In English, such a distinction would most likely be conveyed by using a different word. For example, note the difference when we add these two suffixes to the Ithkuil word wal ‘person’: walurx means ‘identical-looking person,’ whereas waluirx means ‘twin.’ In this way, we can say that the suffix -Vrx with Type-1 vocalic infixes conveys a circumstantial application of its meaning to a stem, while with Type-2 vocalic infixes it conveys a derivational application of its meaning (i.e., wholly new concepts or words are derived from the stem).
<br>
As for Type-3 suffixes, these are used in circumstances where the meaning of the suffix is meant to be applied not to the formative itself, but rather to the immediately adjacent suffix. This is somewhat analogous to the way that adverbs can be used to modify descriptive adjectives in English. For example, in the phrase ‘suddenly blue sky’, it is the blueness that is sudden, not the sky. In Ithkuil, Type-3 affixes modify another affix (usually the one following, unless there are only two suffixes on the stem, in which case the affix order is irrelevant); this is done by using Type-3 vocalic infixes. For example, the affix -Vcč/7, which means ‘made-up, imaginary,’ can be used both circumstantially (using the Type-1 infix) and derivationally (using the Type-2 infix) to modify a stem, or can be used to modify only the adjacent suffix (using the Type-3 infix). Such suffixes must immediately precede the suffix they are modifying, unless they are in word-final position, in which case they modify the immediately preceding suffix. This is illustrated below:
<br><br>
Type-1 affix:  walocča: ‘a made-up/imaginary person’<br>
Type-2 affix:  waloicča: ‘a fictional person’ (i.e., a character from a work of fiction)<br>
Type-3 affix:  waluocčox: ‘a person who is imagined to be large’ (where suffix -V1x/7 = ‘large’)
<br><br>
The following example illustrates the use of a Type-2 affix modified by a Type-3 affix to create the concept of ‘breakfast’, analyzable literally as “formal/conventionalized instance of morning-time eating/drinking of foodstuff”:
<br><br>
‘The clown is eating breakfast.’
            </div>
        </div>
    </div>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="affixtype" id="affixtype0" value="affixtype0"></td>
                <th><label class="form-check-label" for="affixtype0">Type 1</label></th>
                <td>The affix merely incidentally describes the word</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="affixtype" id="affixtype1" value="affixtype1"></td>
                <th><label class="form-check-label" for="affixtype1">Type 2</label></th>
                <td>The  affix's description of the word is integral to its meaning</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="affixtype" id="affixtype2" value="affixtype2"></td>
                <th><label class="form-check-label" for="affixtype2">Type 3</label></th>
                <td>The meaning of the affix describes the next affix, unless it's the last affix used, in which case it applies to the affix directly before it</td>
            </tr>
        </table>
        <div class="accordion accordion-flush">
        <div class="accordion-item">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fivesevenchoiceintro" aria-expanded="false" aria-controls="fivesevenchoiceintro">
            <p>Additionally, please check the box below if the affix is meant to only apply to the stem of the word, not to the rest of the word's meaning as well.</p>
            </button>
            <div id="fivesevenchoiceintro" class="accordion-collapse collapse">
                There is a difference between Slots V versus Slot VII affixes in terms of the phonological structure of the affix, as well as a difference in the semantic scope of the affix over the rest of the formative.  This is explained as follows:
<br><br>
Slot V affixes:  If a CA complex is present in Slot VI of the formative, any Slot V affixes are shown in reversed form:  -CSVX-; however, if the Slot IV VR and Slot VI CA complex have been elided as indicated by Slot I (see Sec. 3.10 on “short-cut” formatives), then any Slot V affixes are shown in the standard form -VXCS-.  As detailed earlier in Sec. 3.6.1, the presence of a Slot V affix requires any Slot VI CA complex to be geminated.
<br>
ALSO:  The semantic scope of any Slot V affixes applies only to the formative Stem, not to its Slot VI CA affix-complex (i.e., the various meanings of the CA affix-complex are applied to the formative stem AFTER the stem has first been modified by its Slot V affixes).
<br>
Slot VII affixes are shown in standard form -VXCS- form, and apply to both the stem AND its CA affix-complex (i.e., the meanings of the CA affix-complex are applied to the formative stem first, then the resulting stem+CA complex is then modified by any Slot VII affixes).  Note that in the absence of any Slot V affix(es), the presence of any Slot VII affix(es) does not trigger the gemination of any Slot VI CA complex.
<br><br>
The following example illustrates the difference between placing the VXCS affix V1x/7 affix -ox (meaning ‘large in size’) in Slot V versus Slot VII:
<br><br>
Slot V:  ‘a group of large but (otherwise) dissimilar cats’<br>
Slot VII:  ‘a large group of dissimilar cats’
            </div>
        </div>
    </div>
        <input type="checkbox" class="form-check-input" name="slot" id="slot">
        <br>
        <button type="button" class="btn" id="addaffix">Add affix to word</button>
        <br>
        <button class="btn btn-primary" type="button" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    chooserMatrix = ["", 0, 0, 0]
    let boxChooser = document.getElementById("slot");
    let type = document.getElementsByName("affixtype");
    let degree = document.getElementsByName("degree");
    let affixstem = document.getElementById("affix");
    boxChooser.addEventListener('click', function() {
        if (boxChooser.checked) {
            chooserMatrix[1] = 1;
        }
        else {
            chooserMatrix[1] = 0;
        }
    });
    for (let i = 0; i < 3; i++) {
        type[i].addEventListener('click', function() {
            chooserMatrix[2] = i;
        });
    }
    for (let i = 0; i < 10; i++) {
        degree[i].addEventListener('click', function() {
            chooserMatrix[3] = i;
        });
    }
    affixstem.addEventListener('input', function() {
        chooserMatrix[0] = affixstem.value;
    });
    let addaffix = document.getElementById("addaffix");
    addaffix.addEventListener('click', function() {
        affixModifyer(chooserMatrix[0], chooserMatrix[1], chooserMatrix[2], chooserMatrix[3]);
        if (boxChooser.checked) {
            boxChooser.checked = false;
        }
        for (let i = 0; i < 3; i++) {
            type[i].checked = false;
        }
        for (let i = 0; i < 10; i++) {
            degree[i].checked = false;
        }
        affixstem.value = "";
    });
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', function() {
        cleanup();
        finale();
    });
}

function affixModifyer(affixstem, boxChooser, type, degree){
    let affixV = [
        ["ae", "a", "ä", "e", "i", "ëi", "ö", "o", "ü", "u"],
        ["ea", "ai", "au", "ei", "eu", "ëu", "ou", "oi", "iu", "ui"],
        ["üo", "ia", "ie", "io", "iö", "eë", "uö", "uo", "ue", "ua"]
    ];
    let typeSelector = type;
    let degreeSelector = degree;
    if (affixstem.substring(0, 1) == "-") {
        affixstem = affixstem.substring(1, affixstem.length - 1);
    }
    if(boxChooser == 0) {//case: slot 7
        let affixBox = document.getElementById("builderBox7");
        let prior;
        prior = document.getElementById("bb6.4").textContent;
        if (prior == "") {
            prior = document.getElementById("bb6.3").textContent;
            if (prior == "") {
                prior = document.getElementById("bb6.2").textContent;
                if (prior == "") {
                    prior = document.getElementById("bb6.1").textContent;
                }
            }
        }
        if (prior == "y" || prior == "w") {
            affixV[2] = ["üo", "uä", "uë", "üä", "üë", "eë", "öë", "öä", "ië", "iä"];
        }
        let current = affixBox.textContent;
        affixBox.textContent = current + affixV[typeSelector][degreeSelector] + affixstem;
    }
    else {//case: slot 5 - same as slot 7, but the c and v switch
        let affixBox = document.getElementById("builderBox5");
        let prior = document.getElementById("builderBox4").textContent;
        prior = prior.substring(prior.length - 2);
        if (prior == "y" || prior == "w") {
            affixV[2] = ["üo", "uä", "uë", "üä", "üë", "eë", "öë", "öä", "ië", "iä"];
        }
        let current = affixBox.textContent;
        affixBox.textContent = current + affixstem + affixV[typeSelector][degreeSelector];
    }
}

function cleanup() {
    //Check for any boxesthat are vowels and can have a w or y beforehand, that haven't been dealt with yet
    //Possible candidates: 4 from 3(3 is root); first in 7 affixes from 6; 8 from 7 or 6 if 7 is blank; 9 from 8
    let box3 = document.getElementById("builderBox3").textContent;
    let box4 = document.getElementById("builderBox4");
    let box7 = document.getElementById("builderBox7");
    let box8 = document.getElementById("builderBox8");
    let box9 = document.getElementById("builderBox9");
    if (box3.substring(box3.length - 2, box3.length - 1) == "y") {
        switch (box4.textContent) {
            case "ia":
                box4.textContent = "uä";
                break;
            case "ie":
                box4.textContent = "uë";
                break;
            case "io":
                box4.textContent = "üä";
                break;
            case "iö":
                box4.textContent = "üë";
                break;
        }
    }
    else if (box3.substring(box3.length - 2, box3.length - 1) == "w") {
        switch (box4.textContent) {
            case "uö":
                box4.textContent = "öë";
                break;
            case "uo":
                box4.textContent = "öä";
                break;
            case "ue":
                box4.textContent = "ië";
                break;
            case "ua":
                box4.textContent = "iä";
                break;
        }
    }
    let box6 = document.getElementById("bb6.4").textContent;
    if (box6 == "") {
        box6 = document.getElementById("bb6.3").textContent;
        if (box6 == "") {
            box6 = document.getElementById("bb6.2").textContent;
            if (box6 == "") {
                box6 = document.getElementById("bb6.1").textContent;
            }
        }
    }
    if (!(box7.textContent == "")) {
        if (box6.substring(box6.length - 2, box6.length - 1) == "y") {
            switch (box7.textContent) {
                case "ia":
                    box7.textContent = "uä";
                    break;
                case "ie":
                    box7.textContent = "uë";
                    break;
                case "io":
                    box7.textContent = "üä";
                    break;
                case "iö":
                    box7.textContent = "üë";
                    break;
            }
        }
        else if (box6.substring(box6.length - 2, box6.length - 1) == "w") {
            switch (box7.textContent) {
                case "uö":
                    box7.textContent = "öë";
                    break;
                case "uo":
                    box7.textContent = "öä";
                    break;
                case "ue":
                    box7.textContent = "ië";
                    break;
                case "ua":
                    box7.textContent = "iä";
                    break;
            }
        }
        if (box7.textContent.substring(box7.textContent.length - 2, box7.textContent.length - 1) == "y") {
            switch (box8.textContent) {
                case "ia":
                    box8.textContent = "uä";
                    break;
                case "ie":
                    box8.textContent = "uë";
                    break;
                case "io":
                    box8.textContent = "üä";
                    break;
                case "iö":
                    box8.textContent = "üë";
                    break;
            }
        }
        else if (box7.textContent.substring(box7.textContent.length - 2, box7.textContent.length - 1) == "w") {
            switch (box8.textContent) {
                case "uö":
                    box8.textContent = "öë";
                    break;
                case "uo":
                    box8.textContent = "öä";
                    break;
                case "ue":
                    box8.textContent = "ië";
                    break;
                case "ua":
                    box8.textContent = "iä";
                    break;
            }
        }
    }
    else {
        if (box6.substring(box6.length - 2, box6.length - 1) == "y") {
            switch (box8.textContent) {
                case "ia":
                    box8.textContent = "uä";
                    break;
                case "ie":
                    box8.textContent = "uë";
                    break;
                case "io":
                    box8.textContent = "üä";
                    break;
                case "iö":
                    box8.textContent = "üë";
                    break;
            }
        }
        else if (box6.substring(box6.length - 2, box6.length - 1) == "w") {
            switch (box8.textContent) {
                case "uö":
                    box8.textContent = "öë";
                    break;
                case "uo":
                    box8.textContent = "öä";
                    break;
                case "ue":
                    box8.textContent = "ië";
                    break;
                case "ua":
                    box8.textContent = "iä";
                    break;
            }
        }
    }
    if (box8.textContent.substring(box8.textContent.length - 2, box8.textContent.length - 1) == "y") {
        switch (box9.textContent) {
            case "ia":
                box9.textContent = "uä";
                break;
            case "ie":
                box9.textContent = "uë";
                break;
            case "io":
                box9.textContent = "üä";
                break;
            case "iö":
                box9.textContent = "üë";
                break;
        }
    }
    else if (box8.textContent.substring(box8.textContent.length - 2, box8.textContent.length - 1) == "w") {
        switch (box9.textContent) {
            case "uö":
                box9.textContent = "öë";
                break;
            case "uo":
                box9.textContent = "öä";
                break;
            case "ue":
                box9.textContent = "ië";
                break;
            case "ua":
                box9.textContent = "iä";
                break;
        }
    }
}

function finale() {
    let guide = document.getElementById("guideText");
    guide.innerHTML = `And now you have a complete Ithkuil word! If you want to make another word, click below:`;
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<!--<form>
    <table>
        <tr id="row0">
            <th class="key">Root</th>
            <td class="value"></td>
            <td id="rootrow">Check <a target="_blank" href="https://ithkuil.net/newithkuil_lexicon.pdf">Lexicon</a> to refrence the meaning of your root.</td>
        </tr>
        <tr id="row1">
            <th class="key">Version</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation1" aria-expanded="false" aria-controls="explanation1">

                </button>
                <div id="explanation1" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row2">
            <th class="key">Stem</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation2" aria-expanded="false" aria-controls="explanation2">

                </button>
                <div id="explanation2" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row3">
            <th class="key">Function</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation3" aria-expanded="false" aria-controls="explanation3">

                </button>
                <div id="explanation3" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row4">
            <th class="key">Specification</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation4" aria-expanded="false" aria-controls="explanation4">

                </button>
                <div id="explanation4" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row5">
            <th class="key">Context</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation5" aria-expanded="false" aria-controls="explanation5">

                </button>
                <div id="explanation5" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row6">
            <th class="key">Affixes</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation6" aria-expanded="false" aria-controls="explanation6">

                </button>
                <div id="explanation6" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row7">
            <th class="key">Configuration</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation7" aria-expanded="false" aria-controls="explanation7">

                </button>
                <div id="explanation7" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row8">
            <th class="key">Extension</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation8" aria-expanded="false" aria-controls="explanation8">

                </button>
                <div id="explanation8" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row9">
            <th class="key">Affiliation</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation9" aria-expanded="false" aria-controls="explanation9">

                </button>
                <div id="explanation9" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row10">
            <th class="key">Perspective</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation10" aria-expanded="false" aria-controls="explanation10">

                </button>
                <div id="explanation10" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row11">
            <th class="key">Essence</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation11" aria-expanded="false" aria-controls="explanation11">

                </button>
                <div id="explanation11" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row12">
            <th class="key">Affixes</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation12" aria-expanded="false" aria-controls="explanation12">

                </button>
                <div id="explanation12" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row13">
            <th class="key">Part8p1</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation13" aria-expanded="false" aria-controls="explanation13">

                </button>
                <div id="explanation13" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row14">
            <th class="key">Part8p2</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation14" aria-expanded="false" aria-controls="explanation14">

                </button>
                <div id="explanation14" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
        <tr id="row15">
            <th class="key">Part9</th>
            <td class="value"></td>
            <td><div class="accordion accordion-flush">
            <div class="accordion-item">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#explanation15" aria-expanded="false" aria-controls="explanation15">

                </button>
                <div id="explanation15" class="accordion-collapse collapse">

                </div>
            </div>
        </div></td>
        </tr>
    </table>-->
    <button type="button" class="btn" id="restart">Make another word</button>
    <!--</form>-->`;
    /*let row0 = document.getElementById("row0");
    let row1 = document.getElementById("row1");
    let row2 = document.getElementById("row2");
    let row3 = document.getElementById("row3");
    let row4 = document.getElementById("row4");
    let row5 = document.getElementById("row5");
    let row6 = document.getElementById("row6");
    let row7 = document.getElementById("row7");
    let row8 = document.getElementById("row8");
    let row9 = document.getElementById("row9");
    let row10 = document.getElementById("row10");
    let row11 = document.getElementById("row11");
    let row12 = document.getElementById("row12");
    let row13 = document.getElementById("row13");
    let row14 = document.getElementById("row14");
    let row15 = document.getElementById("row15");
    let root = row0.getElementsByClassName("value")[0];
    root.textContent = box3;
    switch (box2) {}
    */
    let box2 = document.getElementById("builderBox2");
    let box3 = document.getElementById("builderBox3");
    let box4 = document.getElementById("builderBox4");
    let box5 = document.getElementById("builderBox5");
    let box6 = document.getElementById("builderBox6");
    let box7 = document.getElementById("builderBox7");
    let box8 = document.getElementById("builderBox8");
    let box9 = document.getElementById("builderBox9");
    let box61 = document.getElementById("bb6.1");
    let box62 = document.getElementById("bb6.2");
    let box63 = document.getElementById("bb6.3");
    let box64 = document.getElementById("bb6.4");
    let box81 = document.getElementById("bb8.1");
    let box82 = document.getElementById("bb8.2");
    let restart = document.getElementById("restart");
    restart.addEventListener('click', function() {
        //clear all stuff
        box2.textContent = "";
        box3.textContent = "";
        box4.textContent = "";
        box5.textContent = "";
        box7.textContent = "";
        box9.textContent = "";
        box61.textContent = "";
        box62.textContent = "";
        box63.textContent = "";
        box64.textContent = "";
        box81.textContent = "";
        box82.textContent = "";
        phase1();
    });
}