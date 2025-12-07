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
    phase3();
});

//Still needs to be dealth with: 1.2, 2.2, 3.6.1, 3.10, 4.2.11-4.2.12, cases change where box8 has y or w, 4.7.7, 4.9.7, 4.11, 5.1.4, 5.2.7, 5.5.3, what happens with the first valence, alternative forms of effect and third column aspect, when does mood become y instead of w, 5.7.2, 5.8, format, why the first validation's vowel is placed in parentheses, 6.2-end, 7.6-7, 8, 9, 10, 11

//Phase 1: The root and stem, also specification
function phase1() {
    
    let guide = document.getElementById("guideText");
    guide.innerHTML = `<div class="accordion accordion-flush">
                        <div class="accordion-item">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#rootintro" aria-expanded="false" aria-controls="rootintro">
                            <p>To start, you need a root from the <a target="_blank" href="https://ithkuil.net/newithkuil_lexicon.pdf">Lexicon</a>. This will encompass the main noun or verb that is your subject.</p>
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
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
            The affiliation of your word will refer to the purposes of the individual internal parts of the subject.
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
                            
                        </div>
                    </div>
                </div>
                </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="affil" id="affil1" value="affil1"></td>
                <th><label class="form-check-label" for="affil1">Associative</label></th>
                <td>The internal parts share a common function and goal</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="affil" id="affil2" value="affil2"></td>
                <th><label class="form-check-label" for="affil2">Coalescent</label></th>
                <td>The internal parts have different functions, each of which serves a common goal</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="affil" id="affil3" value="affil3"></td>
                <th><label class="form-check-label" for="affil3">Variative</label></th>
                <td>The internal parts have different functions, with different goals</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
                <td><input type="radio" class="form-check-input" name="perspective" id="perspective0" value="perspective0"></td>
                <th><label class="form-check-label" for="perspective0">Monadic</label></th>
                <td>There is only one instance of the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="perspective" id="perspective1" value="perspective1"></td>
                <th><label class="form-check-label" for="perspective1">Agglomerative</label></th>
                <td>There are some positive amount of instance(s) of the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="perspective" id="perspective2" value="perspective2"></td>
                <th><label class="form-check-label" for="perspective2">Nomic</label></th>
                <td>A general statement concerning all instances of the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="perspective" id="perspective3" value="perspective3"></td>
                <th><label class="form-check-label" for="perspective3">Abstract</label></th>
                <td>A general statement about the subject as a concept</td>
            </tr>
        </table>
        <p>Next to be considered is the Essence. This refers to whether the subject is a definite reality, or a hypothetical representation of a possible instance of the concept.</p>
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
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
                <td><input type="radio" class="form-check-input" name="ext" id="ext0" value="ext0"></td>
                <th><label class="form-check-label" for="ext0">Deliminative</label></th>
                <td>The subject is being considered in its entirety, as a fully defined concept</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext1" value="ext1"></td>
                <th><label class="form-check-label" for="ext1">Proximal</label></th>
                <td>Only an unspecified portion of the subject is being considered</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext2" value="ext2"></td>
                <th><label class="form-check-label" for="ext2">Inceptive</label></th>
                <td>The beginning of the concept is being considered, as a definite beginning</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext3" value="ext3"></td>
                <th><label class="form-check-label" for="ext3">Attenuative</label></th>
                <td>The end of the concept is being considered, as a definite end</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext4" value="ext4"></td>
                <th><label class="form-check-label" for="ext4">Graduative</label></th>
                <td>The beginning of the concept is being considered, as a gradual beginning</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ext" id="ext5" value="ext5"></td>
                <th><label class="form-check-label" for="ext5">Depletive</label></th>
                <td>The end of the concept is being concerned, as a gradual end</td>
            </tr>            
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
                <td><input type="radio" class="form-check-input" name="vers" id="vers0" value="vers0"></td>
                <th><label class="form-check-label" for="vers0">Processual</label></th>
                <td>The subject is an end to itself</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vers" id="vers1" value="vers1"></td>
                <th><label class="form-check-label" for="vers1">Completive</label></th>
                <td>The subject is intended to achieve a result</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Function of your word shows whether the subject is a static state or changes dynamically.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="funct" id="funct0" value="funct0"></td>
                <th><label class="form-check-label" for="funct0">Stative</label></th>
                <td>The subject is a static state</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="funct" id="funct1" value="funct1"></td>
                <th><label class="form-check-label" for="funct1">Dynamic</label></th>
                <td>The subect has change intrinsic to it</td>
            </tr>
        </table>
        <p>The context of your word refers to the characteristics of features being implied by the word.</p>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="cont" id="cont0" value="cont0"></td>
                <th><label class="form-check-label" for="cont0">Existential</label></th>
                <td>The subject has a physical, objective existence</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cont" id="cont1" value="cont1"></td>
                <th><label class="form-check-label" for="cont1">Functional</label></th>
                <td>The subject has subjective, contextual significance</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cont" id="cont2" value="cont2"></td>
                <th><label class="form-check-label" for="cont2">Representational</label></th>
                <td>The subject has metaphorical or symbolic meaning, as opposed to refering to its literal interpretation</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cont" id="cont3" value="cont3"></td>
                <th><label class="form-check-label" for="cont3">Amalgamative</label></th>
                <td>The subject has significance both as itself and as a representation of all instances of the subject</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `Now, you need to choose whether your word will use case or illocution.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="choice" id="choice0" value="choice0"></td>
                <th><label class="form-check-label" for="choice0">Case</label></th>
                <td>The Case refers to what roles nouns take in the scene described by your word</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="choice" id="choice1" value="choice1"></td>
                <th><label class="form-check-label" for="choice1">Illocution</label></th>
                <td>The Illocution refers to the purpose of the statement being made</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Case refers to what roles nouns take in the scene described by your word. There is only one case applied to the word, but they can be grouped into certain categories:`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <p>Transrelative cases classify nouns in relation to an action.</p>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case0" value="case0"></td>
                    <th><label class="form-check-label" for="case0">Thematic</label></th>
                    <td>A participant that does not undergo any change of state</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case1" value="case1"></td>
                    <th><label class="form-check-label" for="case1">Instrumental</label></th>
                    <td>A means through which an effect is implemented</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case2" value="case2"></td>
                    <th><label class="form-check-label" for="case2">Absolutive</label></th>
                    <td>The subject to which an event is done</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case3" value="case3"></td>
                    <th><label class="form-check-label" for="case3">Affective</label></th>
                    <td>The subject that experiences some change to its own state</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case4" value="case4"></td>
                    <th><label class="form-check-label" for="case4">Stimulative</label></th>
                    <td>The party that triggers an existential state on another party</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case5" value="case5"></td>
                    <th><label class="form-check-label" for="case5">Effectuative</label></th>
                    <td>The party that enables an event to occur</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case6" value="case6"></td>
                    <th><label class="form-check-label" for="case6">Ergative</label></th>
                    <td>The agent that causes an event which changes the state of another party</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case7" value="case7"></td>
                    <th><label class="form-check-label" for="case7">Dative</label></th>
                    <td>The recipient of an action or item</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case8" value="case8"></td>
                    <th><label class="form-check-label" for="case8">Inducive</label></th>
                    <td>A party that causes a change of state to itself</td>
                </tr>
            </table>
        <p>Apositive cases designate a state of possession, and classify the status of this possession.</p>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case9" value="case9"></td>
                    <th><label class="form-check-label" for="case9">Possessive</label></th>
                    <td>The subject currently has possession of another noun, which can be terminated</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case10" value="case10"></td>
                    <th><label class="form-check-label" for="case10">Proprietive</label></th>
                    <td>The subject is the owner of another noun</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case11" value="case11"></td>
                    <th><label class="form-check-label" for="case11">Genitive</label></th>
                    <td>The subject has interminable possession or association with another noun</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case12" value="case12"></td>
                    <th><label class="form-check-label" for="case12">Attributive</label></th>
                    <td>The subject is the experiencer of an effect</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case13" value="case13"></td>
                    <th><label class="form-check-label" for="case13">Productive</label></th>
                    <td>The subject is the creator of another noun</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case14" value="case14"></td>
                    <th><label class="form-check-label" for="case14">Interpretative</label></th>
                    <td>The subject is a filter through which another noun is subjectively interpreted</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case15" value="case15"></td>
                    <th><label class="form-check-label" for="case15">Originative</label></th>
                    <td>The subject is the source of another noun</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case16" value="case16"></td>
                    <th><label class="form-check-label" for="case16">Interdependent</label></th>
                    <td>The subject is in a mutually dependant relationship with another noun</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case17" value="case17"></td>
                    <th><label class="form-check-label" for="case17">Partitive</label></th>
                    <td>The subject is quantified within another noun</td>
                </tr>
            </table>
        <p>Associative cases designate nouns that desribe other nouns.</p>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case18" value="case18"></td>
                    <th><label class="form-check-label" for="case18">Applicative</label></th>
                    <td>The subject is the intended use of another noun</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case19" value="case19"></td>
                    <th><label class="form-check-label" for="case19">Purposive</label></th>
                    <td>The subject is the general use of another noun</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case20" value="case20"></td>
                    <th><label class="form-check-label" for="case20">Transmissive</label></th>
                    <td>The subject for whom another noun is intended to be the benefit or detriment</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case21" value="case21"></td>
                    <th><label class="form-check-label" for="case21">Deferential</label></th>
                    <td>The subject for whom something is done in deference towards</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case22" value="case22"></td>
                    <th><label class="form-check-label" for="case22">Contrastive</label></th>
                    <td>The subject is the expected subject to be used in the described scene, but is replaced by another noun</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case23" value="case23"></td>
                    <th><label class="form-check-label" for="case23">Transpositive</label></th>
                    <td>Something is done by another noun in place of the subject doing it</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case24" value="case24"></td>
                    <th><label class="form-check-label" for="case24">Commutative</label></th>
                    <td>The subject is recieved in exchange for something else</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case25" value="case25"></td>
                    <th><label class="form-check-label" for="case25">Comparitive</label></th>
                    <td>The subject acts in a certain way that is different than other nouns</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case26" value="case26"></td>
                    <th><label class="form-check-label" for="case26">Considerative</label></th>
                    <td>The subject is attributed a given view</td>
                </tr>
            </table>
        <p>Adverbial cases mark nouns that act as adverbs to other words.</p>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case27" value="case27"></td>
                    <th><label class="form-check-label" for="case27">Functive</label></th>
                    <td>The subject characterizes the manner in which an action is performed</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case28" value="case28"></td>
                    <th><label class="form-check-label" for="case28">Transformative</label></th>
                    <td>The subject is the end state of another object after a process</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case29" value="case29"></td>
                    <th><label class="form-check-label" for="case29">Classificative</label></th>
                    <td>The subject is a manner in which arranging is peformed</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case30" value="case30"></td>
                    <th><label class="form-check-label" for="case30">Resultative</label></th>
                    <td>The subject is the result of a prior state or action</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case31" value="case31"></td>
                    <th><label class="form-check-label" for="case31">Consumptive</label></th>
                    <td>The subject is a consumed resource used in an action</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case32" value="case32"></td>
                    <th><label class="form-check-label" for="case32">Concessive</label></th>
                    <td>An action happened despite the existence of this subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case33" value="case33"></td>
                    <th><label class="form-check-label" for="case33">Aversive</label></th>
                    <td>An action happened to avoid the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case34" value="case34"></td>
                    <th><label class="form-check-label" for="case34">Conversive</label></th>
                    <td>The subject is the exception to a statement</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case35" value="case35"></td>
                    <th><label class="form-check-label" for="case35">Situative</label></th>
                    <td>The subject is a contextual cause for a given state</td>
                </tr>
            </table>
        <p>Relational cases demonstrate a reltionship to other words.</p>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case36" value="case36"></td>
                    <th><label class="form-check-label" for="case36">Pertinential</label></th>
                    <td>A given word concerns the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case37" value="case37"></td>
                    <th><label class="form-check-label" for="case37">Descriptive</label></th>
                    <td>The subject characterizes another word</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case38" value="case38"></td>
                    <th><label class="form-check-label" for="case38">Correlative</label></th>
                    <td>The subject correlates with another word</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case39" value="case39"></td>
                    <th><label class="form-check-label" for="case39">Compositive</label></th>
                    <td>Another word is composed of the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case40" value="case40"></td>
                    <th><label class="form-check-label" for="case40">Comitative</label></th>
                    <td>The subject accompanies another word</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case41" value="case41"></td>
                    <th><label class="form-check-label" for="case41">Utilitative</label></th>
                    <td>The subject is being used by another word</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case42" value="case42"></td>
                    <th><label class="form-check-label" for="case42">Predicative</label></th>
                    <td>Another word depends upon the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case43" value="case43"></td>
                    <th><label class="form-check-label" for="case43">Relative</label></th>
                    <td>The subject is relative to another word</td>
                </tr>
            </table>
        <p>Affinitive cases act as miscillaneous descriptors.</p>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case44" value="case44"></td>
                    <th><label class="form-check-label" for="case44">Activative</label></th>
                    <td>The subject experiences a state of want</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case45" value="case45"></td>
                    <th><label class="form-check-label" for="case45">Assimilative</label></th>
                    <td>The subject is compared to something which it is not</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case46" value="case46"></td>
                    <th><label class="form-check-label" for="case46">Essive</label></th>
                    <td>The subject is compared to something which it is</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case47" value="case47"></td>
                    <th><label class="form-check-label" for="case47">Terminative</label></th>
                    <td>The subject is the goal of an action</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case48" value="case48"></td>
                    <th><label class="form-check-label" for="case48">Selective</label></th>
                    <td>The subject is a characteristic by which an action repeats</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case49" value="case49"></td>
                    <th><label class="form-check-label" for="case49">Conformative</label></th>
                    <td>An action is done in conformance with the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case50" value="case50"></td>
                    <th><label class="form-check-label" for="case50">Dependent</label></th>
                    <td>An event will only occur if the the subject occurs</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case51" value="case51"></td>
                    <th><label class="form-check-label" for="case51">Vocative</label></th>
                    <td>The subject is being addressed</td>
                </tr>
            </table>
        <p>Spatio-Temporal cases of the first group refer to positions in space, although they can be used metaphorically in temporal senses.</p>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case52" value="case52"></td>
                    <th><label class="form-check-label" for="case52">Locative</label></th>
                    <td>Something is situated or occurs in the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case53" value="case53"></td>
                    <th><label class="form-check-label" for="case53">Attendant</label></th>
                    <td>Something happens in the presence of the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case54" value="case54"></td>
                    <th><label class="form-check-label" for="case54">Allative</label></th>
                    <td>The subject is the target towards which an action is occuring</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case55" value="case55"></td>
                    <th><label class="form-check-label" for="case55">Ablative</label></th>
                    <td>The subject is the origin from which an action is receding</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case56" value="case56"></td>
                    <th><label class="form-check-label" for="case56">Orientative</label></th>
                    <td>The subject is the face towards which an action occurs</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case57" value="case57"></td>
                    <th><label class="form-check-label" for="case57">Interrelative</label></th>
                    <td>Something happens in a location defined through spatial relation to the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case58" value="case58"></td>
                    <th><label class="form-check-label" for="case58">Intrative</label></th>
                    <td>The subject is the boundary to an action</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case59" value="case59"></td>
                    <th><label class="form-check-label" for="case59">Navigative</label></th>
                    <td>An action occurs along the subject</td>
                </tr>
            </table>
        <p>Spatio-Temporal cases of the second group refer to positions in time, although they can be used metaphorically in spatial senses.</p>
            <table>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case60" value="case60"></td>
                    <th><label class="form-check-label" for="case60">Concursive</label></th>
                    <td>The subject is the period of time during which an action occurs</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case61" value="case61"></td>
                    <th><label class="form-check-label" for="case61">Assessive</label></th>
                    <td>The subject is an increment of time or space per which an action occurs</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case62" value="case62"></td>
                    <th><label class="form-check-label" for="case62">Periodic</label></th>
                    <td>The subject is a time frame in which an event occurs</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case63" value="case63"></td>
                    <th><label class="form-check-label" for="case63">Prolapsive</label></th>
                    <td>An event lasts the duration of the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case64" value="case64"></td>
                    <th><label class="form-check-label" for="case64">Precursive</label></th>
                    <td>An event occurs before the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case65" value="case65"></td>
                    <th><label class="form-check-label" for="case65">Postcursive</label></th>
                    <td>An event occurs after the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case66" value="case66"></td>
                    <th><label class="form-check-label" for="case66">Elapsive</label></th>
                    <td>An event is separated from the present by the duration of the subject</td>
                </tr>
                <tr>
                    <td><input type="radio" class="form-check-input" name="case" id="case67" value="case67"></td>
                    <th><label class="form-check-label" for="case67">Prolimitive</label></th>
                    <td>An event terminates by the end of the subject</td>
                </tr>
            </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Illocution of your word refers to the purpose of the statement being made.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill0" value="ill0"></td>
                <th><label class="form-check-label" for="ill0">Assertive</label></th>
                <td>The statement is a true claim about the world</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill1" value="ill1"></td>
                <th><label class="form-check-label" for="ill1">Directive</label></th>
                <td>The statement is a claim of commitment or a command</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill2" value="ill2"></td>
                <th><label class="form-check-label" for="ill2">Declarative</label></th>
                <td>The statement is a declaration</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill3" value="ill3"></td>
                <th><label class="form-check-label" for="ill3">Interrogative</label></th>
                <td>The statement is made as a question for more information</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill4" value="ill4"></td>
                <th><label class="form-check-label" for="ill4">Verificative</label></th>
                <td>The statement is made as a question for a boolean question</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill5" value="ill5"></td>
                <th><label class="form-check-label" for="ill5">Admonitive</label></th>
                <td>The statement is made as a warning</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill6" value="ill6"></td>
                <th><label class="form-check-label" for="ill6">Potentiative</label></th>
                <td>The statement is something that is hoped to occur</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill7" value="ill7"></td>
                <th><label class="form-check-label" for="ill7">Hortative</label></th>
                <td>The statement is something that is wished for, but is not possible</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="ill" id="ill8" value="ill8"></td>
                <th><label class="form-check-label" for="ill8">Conjectural</label></th>
                <td>If the statement were true, then some attached statement would be true</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `Since you chose the Assertive illocution, you need to add a Validation. This demonstrates where you know this true statement about the world from.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val0" value="val0"></td>
                <th><label class="form-check-label" for="val0">Observational</label></th>
                <td>Present sensory knowledge or experience</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val1" value="val1"></td>
                <th><label class="form-check-label" for="val1">Recollective</label></th>
                <td>Past sensory knowledge or experience</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val2" value="val2"></td>
                <th><label class="form-check-label" for="val2">Purportive</label></th>
                <td>Knowledge from a potentially verifiable third party source</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val3" value="val3"></td>
                <th><label class="form-check-label" for="val3">Reportive</label></th>
                <td>Knowledge directly from a third party source</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val4" value="val4"></td>
                <th><label class="form-check-label" for="val4">Unspecified</label></th>
                <td>Deliberately unspecified source</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val5" value="val5"></td>
                <th><label class="form-check-label" for="val5">Imaginary</label></th>
                <td>The statement is false</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val6" value="val6"></td>
                <th><label class="form-check-label" for="val6">Conventional</label></th>
                <td>Collectively agreed upon traditional knowledge</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val7" value="val7"></td>
                <th><label class="form-check-label" for="val7">Intuitive</label></th>
                <td>Derived from intuition</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="val" id="val8" value="val8"></td>
                <th><label class="form-check-label" for="val8">Inferential</label></th>
                <td>Inferred from evidence</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `Next comes a choice of what type of verb modification will go in the word.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod0" value="vMod0"></td>
                <th><label class="form-check-label" for="vMod0">Valence</label></th>
                <td>The Valence of a word shows what level of participation is performed by other parties in the described scene</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod1" value="vMod1"></td>
                <th><label class="form-check-label" for="vMod1">Phase</label></th>
                <td>The Phase of a word refers to the behavior of its duration</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod2" value="vMod2"></td>
                <th><label class="form-check-label" for="vMod2">Effect</label></th>
                <td>The Effect of the word demonstrates whether the situation benefits an involved party, or is to its detriment</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod3" value="vMod3"></td>
                <th><label class="form-check-label" for="vMod3">Level</label></th>
                <td>The Level of a word describes how closely it is compared to something</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="vMod" id="vMod4" value="vMod4"></td>
                <th><label class="form-check-label" for="vMod4">Aspect</label></th>
                <td>The Aspect of the word refers to how it related to the contextual present</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Valence of a word shows what level of participation is performed by other parties in the described scene.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence0" value="valence0"></td>
                <th><label class="form-check-label" for="valence0">Monoactive</label></th>
                <td>No other parties are participating</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence1" value="valence01"></td>
                <th><label class="form-check-label" for="valence1">Parallel</label></th>
                <td>A second party is doing the same action as the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence2" value="valence2"></td>
                <th><label class="form-check-label" for="valence2">Corollary</label></th>
                <td>A second party is doing a different action at the same time as the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence3" value="valence3"></td>
                <th><label class="form-check-label" for="valence3">Reciprocal</label></th>
                <td>The parties are doing an action together</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence4" value="valence4"></td>
                <th><label class="form-check-label" for="valence4">Complementary</label></th>
                <td>A second party does a complimentary action to that of the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence5" value="valence5"></td>
                <th><label class="form-check-label" for="valence5">Duplicative</label></th>
                <td>A second party copies the action of the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence6" value="valence6"></td>
                <th><label class="form-check-label" for="valence6">Demonstrative</label></th>
                <td>The subject demonstrates how to perform an action to a second party</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence7" value="valence7"></td>
                <th><label class="form-check-label" for="valence7">Contingent</label></th>
                <td>The subject performs an action, with the intent that a second party performs a sequential next action</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="valence" id="valence8" value="valence8"></td>
                <th><label class="form-check-label" for="valence8">Participative</label></th>
                <td>Both parties participated in an action together</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Phase of a word refers to the behavior of its duration.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase0" value="phase0"></td>
                <th><label class="form-check-label" for="phase0">Punctual</label></th>
                <td>There is a single instantaneous event</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase1" value="phase1"></td>
                <th><label class="form-check-label" for="phase1">Iterative</label></th>
                <td>There are multiple iterations of an instantaneous event occurring rapidly</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase2" value="phase2"></td>
                <th><label class="form-check-label" for="phase2">Repetitive</label></th>
                <td>There are multiple iterations of a brief event occurring rapidly</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase3" value="phase3"></td>
                <th><label class="form-check-label" for="phase3">Intermittent</label></th>
                <td>There are multiple iterations of an instantaneous event occurring with a longer time between them </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase4" value="phase4"></td>
                <th><label class="form-check-label" for="phase4">Recurrent</label></th>
                <td>There are multiple iterations of a long event occurring with a long time between then </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase5" value="phase5"></td>
                <th><label class="form-check-label" for="phase5">Frequentative</label></th>
                <td>There are multiple iterations of an instantaneous event occurring rapidly, with longer pauses between sets of iterations </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase6" value="phase6"></td>
                <th><label class="form-check-label" for="phase6">Fragmentative</label></th>
                <td>There are multiple iterations of an instantaneous event occurring rapidly, with longer pauses between the sets of iterations of randomly differing lengths </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase7" value="phase7"></td>
                <th><label class="form-check-label" for="phase7">Vacilltative</label></th>
                <td>There are multiple iterations of a long event occurring rapidly, with longer pauses between the sets of iterations of randomly differing lengths </td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="phase" id="phase8" value="phase8"></td>
                <th><label class="form-check-label" for="phase8">Fluctuative</label></th>
                <td>There are multiple iterations of both long and instantaneous versions of the event, with both short and long pauses between them, in random sequence</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Effect of the word demonstrates whether the situation benefits an involved party, or is to its detriment.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect0" value="effect0"></td>
                <th><label class="form-check-label" for="effect0">Beneficial to Speaker</label></th>
                <td></td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect1" value="effect1"></td>
                <th><label class="form-check-label" for="effect1">Beneficial to Addressee</label></th>
                <td></td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect2" value="effect2"></td>
                <th><label class="form-check-label" for="effect2">Beneficial to Third Party</label></th>
                <td></td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect3" value="effect3"></td>
                <th><label class="form-check-label" for="effect3">Beneficial to Self</label></th>
                <td>Beneficial to the word itself</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect4" value="effect4"></td>
                <th><label class="form-check-label" for="effect4">Unknown Benefit</label></th>
                <td>The beneficial status is unknown or irrelevant</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect5" value="effect5"></td>
                <th><label class="form-check-label" for="effect5">Detrimental to Self</label></th>
                <td>Detrimental to the word itself</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect6" value="effect6"></td>
                <th><label class="form-check-label" for="effect6">Detrimental to Third Party</label></th>
                <td></td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect7" value="effect7"></td>
                <th><label class="form-check-label" for="effect7">Detrimental to Addressee</label></th>
                <td></td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="effect" id="effect8" value="effect8"></td>
                <th><label class="form-check-label" for="effect8">Detrimental to Speaker</label></th>
                <td></td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Level of a word describes how closely it is compared to something.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level0" value="level0"></td>
                <th><label class="form-check-label" for="level0">Minimal</label></th>
                <td>The comparison is minimally possible for the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level1" value="level1"></td>
                <th><label class="form-check-label" for="level1">Subequative</label></th>
                <td>The standard of the comparison is less than or up to achievable for the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level2" value="level2"></td>
                <th><label class="form-check-label" for="level2">Inferior</label></th>
                <td>The comparison of the subject is the lowest ever recorded for the standard</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level3" value="level3"></td>
                <th><label class="form-check-label" for="level3">Deficient</label></th>
                <td>The comparison of the subject is below the standard</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level4" value="level4"></td>
                <th><label class="form-check-label" for="level4">Equative</label></th>
                <td>The comparison is at the standard for the subject</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level5" value="level5"></td>
                <th><label class="form-check-label" for="level5">Surpassive</label></th>
                <td>The comparison of the subject is above the standard</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level6" value="level6"></td>
                <th><label class="form-check-label" for="level6">Superlative</label></th>
                <td>The comparison of the subject is the highest ever recorded for the standard</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level7" value="level7"></td>
                <th><label class="form-check-label" for="level7">Superequative</label></th>
                <td>The comparison of the subject can be at or above the standard</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="level" id="level8" value="level8"></td>
                <th><label class="form-check-label" for="level8">Maximal</label></th>
                <td>The comparison is maximally possible for the subject</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Aspect of the word refers to how it related to the contextual present.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect0" value="aspect0"></td>
                <th><label class="form-check-label" for="aspect0">Retrospective</label></th>
                <td>The action has been done</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect1" value="aspect1"></td>
                <th><label class="form-check-label" for="aspect1">Prospective</label></th>
                <td>The action will be done</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect2" value="aspect2"></td>
                <th><label class="form-check-label" for="aspect2">Habitual</label></th>
                <td>The action is in a state of continuing</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect3" value="aspect3"></td>
                <th><label class="form-check-label" for="aspect3">Progressive</label></th>
                <td>The action is is currently occurring</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect4" value="aspect4"></td>
                <th><label class="form-check-label" for="aspect4">Imminent</label></th>
                <td>The action will imminently occur</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect5" value="aspect5"></td>
                <th><label class="form-check-label" for="aspect5">Precessive</label></th>
                <td>The action has just occurred</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect6" value="aspect6"></td>
                <th><label class="form-check-label" for="aspect6">Regulative</label></th>
                <td>Party/ies are engaged in the performance of the action</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect7" value="aspect7"></td>
                <th><label class="form-check-label" for="aspect7">Summative</label></th>
                <td>The action has already been performed</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect8" value="aspect8"></td>
                <th><label class="form-check-label" for="aspect8">Anticipatory</label></th>
                <td>The action has not yet been performed</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect9" value="aspect9"></td>
                <th><label class="form-check-label" for="aspect9">Resumptive</label></th>
                <td>The action is resumed</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect10" value="aspect10"></td>
                <th><label class="form-check-label" for="aspect10">Cessative</label></th>
                <td>The action has ceased</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect11" value="aspect11"></td>
                <th><label class="form-check-label" for="aspect11">Pausal</label></th>
                <td>The action has paused</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect12" value="aspect12"></td>
                <th><label class="form-check-label" for="aspect12">Regressive</label></th>
                <td>After a hiatus caused by an intervening event, the action has resumed</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect13" value="aspect13"></td>
                <th><label class="form-check-label" for="aspect13">Preclusive</label></th>
                <td>All steps of the action have been performed together</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect14" value="aspect14"></td>
                <th><label class="form-check-label" for="aspect14">Continuative</label></th>
                <td>The action is still continuing</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect15" value="aspect15"></td>
                <th><label class="form-check-label" for="aspect15">Incessative</label></th>
                <td>The action continues without stopping</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect16" value="aspect16"></td>
                <th><label class="form-check-label" for="aspect16">Experiential</label></th>
                <td>The action occurs at some point in one's experience</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect17" value="aspect17"></td>
                <th><label class="form-check-label" for="aspect17">Interruptive</label></th>
                <td>The action continued until being interrupted</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect18" value="aspect18"></td>
                <th><label class="form-check-label" for="aspect18">Preemptive</label></th>
                <td>The action finally occurred</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect19" value="aspect19"></td>
                <th><label class="form-check-label" for="aspect19">Climactic</label></th>
                <td>The action has occurred for the final time</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect20" value="aspect20"></td>
                <th><label class="form-check-label" for="aspect20">Dilatory</label></th>
                <td>The finishing of the action was delayed</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect21" value="aspect21"></td>
                <th><label class="form-check-label" for="aspect21">Temporary</label></th>
                <td>The action only applies temporarily</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect22" value="aspect22"></td>
                <th><label class="form-check-label" for="aspect22">Expenditive</label></th>
                <td>The action consumes all of the performer’s time</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect23" value="aspect23"></td>
                <th><label class="form-check-label" for="aspect23">Limitive</label></th>
                <td>The action was performed just in time</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect24" value="aspect24"></td>
                <th><label class="form-check-label" for="aspect24">Expeditive</label></th>
                <td>The action was performed in a hurry</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect25" value="aspect25"></td>
                <th><label class="form-check-label" for="aspect25">Protractive</label></th>
                <td>The action has been occurring for a long period of time</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect26" value="aspect26"></td>
                <th><label class="form-check-label" for="aspect26">Preparatory</label></th>
                <td>The action was done in preparation for another action</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect27" value="aspect27"></td>
                <th><label class="form-check-label" for="aspect27">Disclusive</label></th>
                <td>The action reveals a piece of information</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect28" value="aspect28"></td>
                <th><label class="form-check-label" for="aspect28">Conclusive</label></th>
                <td>The attached statement is the direct outcome of the action</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect29" value="aspect29"></td>
                <th><label class="form-check-label" for="aspect29">Culminative</label></th>
                <td>The action is the result of a long set of steps</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect30" value="aspect30"></td>
                <th><label class="form-check-label" for="aspect30">Intermediative</label></th>
                <td>The action occurred at some point during another event</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect31" value="aspect31"></td>
                <th><label class="form-check-label" for="aspect31">Tardative</label></th>
                <td>The action loses intensity over time</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect32" value="aspect32"></td>
                <th><label class="form-check-label" for="aspect32">Transitional</label></th>
                <td>The action is the first step in a preparatory process</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect33" value="aspect33"></td>
                <th><label class="form-check-label" for="aspect33">Intercommutative</label></th>
                <td>The action is done in reciprocation</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect34" value="aspect34"></td>
                <th><label class="form-check-label" for="aspect34">Motive</label></th>
                <td>Participation in the action requires that party/ies be absent from the present context</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="aspect" id="aspect35" value="aspect35"></td>
                <th><label class="form-check-label" for="aspect35">Sequential</label></th>
                <td>The action is a set of identical instances of one action, that together progress along some goal</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Mood of a word demonstrates whether the speaker is sure of the factuality of the statement, and how true presumptions to the statement are.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood0" value="mood0"></td>
                <th><label class="form-check-label" for="mood0">Factual</label></th>
                <td>The statement is certain and any underlying presumption are true</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood1" value="mood1"></td>
                <th><label class="form-check-label" for="mood1">Subjunctive</label></th>
                <td>The statement is uncertain, but the underlying presumptions are certain</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood2" value="mood2"></td>
                <th><label class="form-check-label" for="mood2">Assumptive</label></th>
                <td>Whether the statement will be true or not depends on the currently unknown underlying conditions</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood3" value="mood3"></td>
                <th><label class="form-check-label" for="mood3">Speculative</label></th>
                <td>The underlying conditions are of unknown status, and if true, the statement would still be uncertain</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood4" value="mood4"></td>
                <th><label class="form-check-label" for="mood4">Counterfactive</label></th>
                <td>The underlying conditions are false but if they were true, the statement would be true</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="mood" id="mood5" value="mood5"></td>
                <th><label class="form-check-label" for="mood5">Hypothetical</label></th>
                <td>The underlying conditions are false, and even if they were true, it is unknown whether or not the statement would be true</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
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
    guide.textContent = `The Case-Scope of your word shows what effect the case used by the word has on adjacent words.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<form>
        <table>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope0" value="cscope0"></td>
                <th><label class="form-check-label" for="cscope0">Natural</label></th>
                <td>The case is given by another word, or otherwise, this is the main subject of the verb. If you chose a case of the Relational or Appositive cases, this scope should be selected</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope1" value="cscope1"></td>
                <th><label class="form-check-label" for="cscope1">Antecedent</label></th>
                <td>The case of the word applies to all other unmarked words</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope2" value="cscope2"></td>
                <th><label class="form-check-label" for="cscope2">Subaltern</label></th>
                <td>The clauses of words with the Qualifier case-scope refer to this</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope3" value="cscope3"></td>
                <th><label class="form-check-label" for="cscope3">Qualifier</label></th>
                <td>This word refers to words with the Subaltern case-scope</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope4" value="cscope4"></td>
                <th><label class="form-check-label" for="cscope4">Precedent</label></th>
                <td>The case of this word associates only with the immediate next word</td>
            </tr>
            <tr>
                <td><input type="radio" class="form-check-input" name="cscope" id="cscope5" value="cscope5"></td>
                <th><label class="form-check-label" for="cscope5">Successive</label></th>
                <td>The case of this word associates only with the immediately previous word</td>
            </tr>
        </table>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let cscope = document.getElementsByName("cscope");
    for (let i = 0; i < 9; i++) {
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
    guide.innerHTML = `Now, you can add additional affixes to give more information about the scene described by your word. The list of affixes can be found <a href="https://ithkuil.net/newithkuil_affixes.pdf">here</a>.`
    let main = document.getElementById("modifyerSelection");
    main.innerHTML = `<p>If you've chosen an affix that you want to add, enter it below:</p>
    <form>
        <input type="text" class="form-control" id="affix" placeholder="-xmpl">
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
            <input type="radio" class="form-check-input" name="degree" id="degree9" value="degree9"><label class="form-check-label" for="degree9">9</label>
        <p>Then, choose the type of the affix:</p>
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
        <p>Additionally, please check the box below if the affix is meant to only apply to the stem of the word, not to the rest of the word's meaning as well.</p>
        <input type="checkbox" class="form-check-input" name="slot" id="slot">
        <br>
        <button class="btn btn-primary" id="add">Add affix to word</button>
        <br>
        <button class="btn btn-primary" id="nextStep">Next<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg></button>
        </form>`;
    let add = document.getElementById("add");
    add.addEventListener('click', affixModifyer);
    let next_step = document.getElementById("nextStep");
    next_step.addEventListener('click', phase4);
}

function affixModifyer(){
    let affixV = [
        ["ae", "a", "ä", "e", "i", "ëi", "ö", "o", "ü", "u"],
        ["ea", "ai", "au", "ei", "eu", "ëu", "ou", "oi", "iu", "ui"],
        ["üo", "ia", "ie", "io", "iö", "eë", "uö", "uo", "ue", "ua"]
    ];
    let boxChooser = document.getElementById("slot");
    let type = document.getElementsByName("affixtype");
    let degree = document.getElementsByName("degree");
    let typeSelector = 0;
    let degreeSelector = 0;
    for (let i = 0; i < 3; i++) {
        if (type[i].checked) {
            typeSelector = i;
            break;
        }
    }
    for (let i = 0; i < 10; i++) {
        if (degree[i].checked) {
            degreeSelector = i;
            break;
        }
    }
    let affixstem = document.getElementById("affix").value;
    if (affixstem.substring(0, 1) = "-") {
        affixstem = affixstem.substring(1, affixstem.length - 1);
    }
    if(!boxChooser.checked) {//case: slot 7
        let affixBox = document.getElementById("builderBox7");
        let prior;
        try {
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
        }
        catch (e) {
            prior = document.getElementById("builderBox6");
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