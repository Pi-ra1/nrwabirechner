//some comments:
//1. Doesnt work on timetables with more than 3 languag/science fields
//3. comments are still missing
//4. This code is a mess have luck finding anything







const faecher=[
    {value:"deu",label:"Deutsch"},
    {value:"mat",label:"Mathe"},
    {value:"eng",label:"Englisch"},
    {value:"spa",label:"Spanisch"},
    {value:"fra",label:"Französisch"},
    {value:"phy",label:"Physik"},
    {value:"che",label:"Chemie"},
    {value:"bio",label:"Biologie"},
    {value:"erd",label:"Erdkunde"},
    {value:"ges",label:"Geschichte"},
    {value:"phi",label:"Philosophie"},
    {value:"kun",label:"Kunst"},
    {value:"mus",label:"Musik"},
    {value:"spo",label:"Sport"},
    {value:"rel",label:"Religion"},
    {value:"sow",label:"Sozialwissenschaften"},
    {value:"pro",label:"Projektkurs"},
].sort((a,b)=>{return a.label.localeCompare(b.label)});

/**
 * Gibt das Fach, also dict aus value und label, zu value aus
 * @param {string} value das Kürzel zu dem das Fach gesucht ist 
 */
function getFachByValue(value){
    faecher.forEach((fach)=>{
        if(fach.value===value) return fach
    })
}
/**
 * Gibt das Fach, also dict aus value und label, zu label aus.
 * @param {*} label das label zu dem das Fach gesucht ist
 * @returns 
 */
function getFachByLabel(label){
    let out=null
    faecher.forEach((fach)=>{
        if(fach.label===label) out=fach
    })
    return out
}

/**
 * toggles between the classes "nichtErlaubt" und ohne
 * @param {Element} fachEl 
 */
function toggle(fachEl){
    if(fachEl.classList.contains("nichtErlaubt")){
        fachEl.classList.remove("nichtErlaubt")

    }
    else{
        fachEl.classList.remove("gewaehlt")
        fachEl.classList.add("nichtErlaubt")
    }
}

/**
 * toggles the partner subject in the same year
 * @param {Element} fachEl 
 */
function updateValidFaecher(fachEl){
    const fach=getFachByLabel(fachEl.textContent);
    const value=fach.value;
    if(value=="mus") toggle(document.getElementById("q"+fachEl.dataset.year+"kun"))
    else if(value=="kun") toggle(document.getElementById("q"+fachEl.dataset.year+"mus"))
    else if(value=="phi") toggle(document.getElementById("q"+fachEl.dataset.year+"rel"))     
    else if(value=="rel") toggle(document.getElementById("q"+fachEl.dataset.year+"phi"))       
}


const abifaecher=[
    {value:"deu",label:"Deutsch"},
    {value:"mat",label:"Mathe"},
    {value:"eng",label:"Englisch"},
    {value:"spa",label:"Spanisch"},
    {value:"fra",label:"Französisch"},
    {value:"phy",label:"Physik"},
    {value:"che",label:"Chemie"},
    {value:"bio",label:"Biologie"},
    {value:"erd",label:"Erdkunde"},
    {value:"ges",label:"Geschichte"},
    {value:"phi",label:"Philosophie"},
    {value:"kun",label:"Kunst"},
    {value:"mus",label:"Musik"},
    {value:"spo",label:"Sport"},
    {value:"rel",label:"Religion"},
].sort((a,b)=>{return a.label.localeCompare(b.label)});
const agf=[["deu","eng","fra","kun","mus","spa"],["ges","erd","phi"],["mat","che","bio","phy"]];
const pflicht=[["deu","mat","ges","spo"],["deu","mat","ges","spo","sow"]]
const unmoeglich=[["sow"],["pro"]]
const fremdsprachen=["eng","fra","spa"]
const naturwissenschaften=["phy","che","bio"]
const abiFaecherValues={}


/**
 * deletes the Column at index
 * @param {*} table 
 * @param {Number} index 
 */
function deleteColumn(table, index) {
  for (const row of table.rows) {
    row.deleteCell(index);
  }
}

/**
 * Every element of a that isnt in b
 * @param {Array} a 
 * @param {Array} b 
 * @returns 
 */
function subarr(a,b){
    let x =a.slice()
    let removes=[]
    for(let i=0;i<x.length;i++){
        if(b.includes(x[i])) removes.push(i)
    }
    removes.reverse()
    removes.forEach((i)=>{x.splice(i,1)})
    return x
}
/**
 * new array with all elements of a and after the ones from b
 * @param {Array} a 
 * @param {Array} b 
 * @returns 
 */
function addarr(a,b){
    let x=a.slice()
    b.forEach((el)=>{
        x.push(el)
    })
    return x
}
/**
 * a+the elements of b that arent in a
 * @param {Array} a 
 * @param {Array} b 
 * @returns 
 */
function addarrnocopy(a,b){
    return addarr(a,subarr(b,a))
}
/**
 * returns every element of a that is in b
 * @param {Array} a 
 * @param {Array} b 
 * @returns 
 */
function filterarr(a,b){
    return subarr(a,subarr(a,b))
}
/**
 * 
 * @param {Array} a 
 * @returns {Number}
 */
function avr(a){
    let sum=0
    a.forEach((x)=>{sum+=x})
    return sum/a.length
}

/**
 * returns the cell from the column that has the header in row 0 and the row with index row
 * @param {*} table 
 * @param {string} header 
 * @param {Number} row 
 * @returns 
 */
function getcellfromcolumn(table,header,row){
    return table.rows[row].cells[Array.from(table.rows[0].cells).map((el)=>el.textContent).indexOf(header)]
}

/**
 * returns all courses([<subject>,<semester(starting at 0)>]) the user has picked
 * @returns 
 */
function getAllKurse(){
    const kurswahlTable=document.getElementById("faechertable");
    let kurse=[]
    for(let i=0;i<2;i++){
        Array.from(kurswahlTable.rows[i].cells).forEach((fachEl)=>{
            if(fachEl.classList.contains("gewaehlt")) {kurse.push([fachEl.textContent,(2*i).toString()]);kurse.push([fachEl.textContent,(2*i+1).toString()])}
        })
    }
    return kurse
}
/**
 * returns True if both verificationlights are green
 * @returns {boolean}
 */
function isallgreen(){
    const verilight1=document.getElementById("kurswahlverilight")
    const verilight2=document.getElementById("abiverilight")
    return !((verilight1.classList.contains("red")||verilight1.classList.contains("red")))
}

function isFachwahlValid(fach){
    const notvalid=Array.from(document.querySelectorAll(".nichtErlaubt")).map((el)=>el.textContent)
    return !notvalid.includes(fach.label)
}

/**
 * checks if the Abi-subjects match the rules and updates the verifocationlight
 */
function updateAbiVeriOut(){
    const light=document.getElementById('abiverilight')
    
    light.classList.remove("red");
    const fachvals=Object.values(abiFaecherValues)
    fachvals.forEach((val)=>{
        if(val===null) {
            light.classList.add("red")
        }
    });
    if(new Set(fachvals).size !== fachvals.length) light.classList.add("red");
    const essentials=["mat","eng","deu"];

    let numess=0;
    let agfenthalten=[false,false,false];
    
    fachvals.forEach((val)=>{
        if(essentials.includes(val)) numess++;
        for(let i=0;i<3;i++){
            if(agf[i].includes(val)) agfenthalten[i]=true;
        }
    });
    if(agfenthalten[0]+agfenthalten[1]+agfenthalten[2]!==3||numess<2) light.classList.add("red");
}
/**
 * checks if the picked subjects satisfy the requirements and updates the verificationlight
 */
function updateFachwahlVeriOut(){
    const light=document.getElementById('kurswahlverilight')
    light.classList.remove("red")
    let gewaehlteFaecherCount=0
    for(let i=0;i<2;i++){
        let hasnawi=false
        let hassprache=false
        let hasmusorkun=false
        let hasphiorrel=false
        let spracheandnawicount=0


        let gewaehltInQi=[];
        fachwahltable=document.getElementById("faechertable");
        Array.from(fachwahltable.rows[i].cells).forEach((fachEl)=>{
            if(fachEl.classList.contains("gewaehlt")) gewaehltInQi.push(fachEl);
        });
        gewaehltInQi.forEach((fachEl)=>{
            const fach=getFachByLabel(fachEl.textContent)
            if(naturwissenschaften.includes(fach.value)) {
                hasnawi=true
                spracheandnawicount++
            }
            if(fremdsprachen.includes(fach.value)) {
                hassprache=true
                spracheandnawicount++
            }
            if(["mus","kun"].includes(fach.value)) hasmusorkun=true
            if(["phi","rel"].includes(fach.value)) hasphiorrel=true
            gewaehlteFaecherCount++;
        });
        if(!(hasnawi && hassprache && hasmusorkun && hasphiorrel && spracheandnawicount>=3)) light.classList.add("red")
    }
    if(gewaehlteFaecherCount<19) light.classList.add("red")
}
/**
 * returns a set of all subjects chosen in any semester by the user(here the subjects are given by their labels)
 */
function getgewaehlteFaecher(){
    const kurswahlTable=document.getElementById("faechertable");
    let gewaehlteFaecher=[[],[]]
    for(let i=0;i<2;i++){
        Array.from(kurswahlTable.rows[i].cells).forEach((fachEl)=>{
            if(fachEl.classList.contains("gewaehlt")) gewaehlteFaecher[i].push(fachEl.textContent)
        })
    }

    return new Set(gewaehlteFaecher[0].concat(gewaehlteFaecher[1]))
}
/**
 * updates the table for Block1, removes useless columns and adds new ones. Also checks for new Lks and blocks certain parts of the table when neccesairy
 */
function updateMarktable(){
    const kurswahlTable=document.getElementById("faechertable");
    let gewaehlteFaecher=[[],[]]
    for(let i=0;i<2;i++){
        Array.from(kurswahlTable.rows[i].cells).forEach((fachEl)=>{
            if(fachEl.classList.contains("gewaehlt")) gewaehlteFaecher[i].push(fachEl.textContent)
        })
    }

    const gewaehlteFaecherSet= new Set(gewaehlteFaecher[0].concat(gewaehlteFaecher[1]))
    //const gewaehlteFaecherSet= getgewaehlteFaecher()
    let faecherJahre={}
    gewaehlteFaecherSet.forEach((fach)=>{
        faecherJahre[fach]=[]
        for(let i=0;i<2;i++){
            if(gewaehlteFaecher[i].includes(fach)){
                faecherJahre[fach].push(i*2+1,i*2+2)
            }
        }
    })
    
    const markTable=document.getElementById("marktable")
    
    const vorherangezeigtefaecher=Array.from(markTable.rows[0].cells).map((el)=>el.textContent)
    vorherangezeigtefaecher.shift();
    let hilfsarr=[]
    for(let i=0;i<vorherangezeigtefaecher.length;i++){
        if(!gewaehlteFaecherSet.has(vorherangezeigtefaecher[i])) hilfsarr.push(i+1)
    }
    hilfsarr.sort((a,b)=>b-a).forEach((index)=>{deleteColumn(markTable,index)})
    gewaehlteFaecherSet.forEach((fach)=>{
        if(!vorherangezeigtefaecher.includes(fach)){
            const th=document.createElement("th")
            th.textContent=fach
            markTable.rows[0].appendChild(th)
            for(let i=1;i<5;i++){
                const td=document.createElement("td")
                markTable.rows[i].appendChild(td)
                //if(Array.from(document.querySelectorAll(".dropdown-box")).slice(0,2).map((el)=>el.textContent).includes(fach)) td.classList.add("lk")
                // const input = document.createElement("input");
                // input.type = "number";               // numbers only, number keyboard on phones
                // input.step = "1";
                // input.min=0
                // input.max=15
                // td.appendChild(input);
                // input.addEventListener("change", () => {
                //     const v = parseFloat(input.value);
                //     if (isNaN(v)) { input.value = ""; return; }
                //     input.value = Math.min(15, Math.max(0, v)); 
                // });
                // input.addEventListener("input", () => {
                //     const note = parseFloat(input.value);
                //     if (isNaN(note)) return;        
                //     if(!Number.isInteger(note)||note<0||note>15) return

                // });
            }
        }
    })
    for(let i=1;i<markTable.rows.length;i++){
        for(let j=1;j<markTable.rows[i].cells.length;j++){
            const td =markTable.rows[i].cells[j]
            const fach=markTable.rows[0].cells[j].textContent
            td.classList.remove("empty")
            td.classList.remove("lk")
            if(Array.from(document.querySelectorAll(".dropdown-box")).slice(0,2).map((el)=>el.textContent).includes(fach)) td.classList.add("lk")
            if(!faecherJahre[fach].includes(i)) td.classList.add("empty")
            else{
                if(td.querySelector("input")==null){
                    const input = document.createElement("input");
                    input.type = "number";               // numbers only, number keyboard on phones
                    input.step = "1";
                    input.min=0
                    input.max=15
                    td.appendChild(input);
                    input.addEventListener("change", () => {
                        const v = parseFloat(input.value);
                        if (isNaN(v)) { input.value = ""; return; }
                        input.value = Math.min(15, Math.max(0, v)); 
                    });
                    input.addEventListener("input", () => {
                        const note = parseFloat(input.value);
                        if (isNaN(note)) return;        
                        if(!Number.isInteger(note)||note<0||note>15) return
                        if(isallgreen()) updateAbiNote()
                    });
                }
                
            }
        }
    }
    // const verilight1=document.getElementById("kurswahlverilight")
    // const verilight2=document.getElementById("abiverilight")
    // if(!(verilight1.classList.contains("red")||verilight1.classList.contains("red")))console.log(getpflichtkurse())
}
function getAbiFaecher(){
    return filterarr(Array.from(document.querySelectorAll(".dropdown-box")).map((El)=>El.textContent),faecher.map((a)=>a.label))
 
}
/**
 * updates the table for the expectations of the Abi marks based on the current Abi-subjects
 */
function updateAbiVermutungen(){
    const vermtable=document.getElementById("abiplantable")
    const abifaecher=filterarr(Array.from(document.querySelectorAll(".dropdown-box")).map((El)=>El.textContent),faecher.map((a)=>a.label))
    let hilfsarr=Array.from(vermtable.rows[0].cells).map((El)=>El.textContent)
    hilfsarr.shift()
    const aktangezeigtefaecher=hilfsarr
    hilfsarr=Array.from(vermtable.rows[1].cells)
    hilfsarr.shift()
    const aktNoten=hilfsarr.map((El)=>El.querySelector("input").value)
    for(let i=aktangezeigtefaecher.length;i>0;i--){
        deleteColumn(vermtable,i)
    }
    for(let i=0;i<abifaecher.length;i++){
        const th=document.createElement("th")
        const td=document.createElement("td")
        vermtable.rows[0].appendChild(th)
        vermtable.rows[1].appendChild(td)
        th.textContent=abifaecher[i]
        const input = document.createElement("input");
        input.type = "number";               // numbers only, number keyboard on phones
        input.step = "1";
        input.min=0
        input.max=15
        td.appendChild(input);
        input.addEventListener("change", () => {
            const v = parseFloat(input.value);
            if (isNaN(v)) { input.value = ""; return; }
            input.value = Math.min(15, Math.max(0, v)); 
        });
        input.addEventListener("input", () => {
            const note = parseFloat(input.value);
            if (isNaN(note)) return;        
            if(!Number.isInteger(note)||note<0||note>15) return
            if(isallgreen()) updateAbiNote()
        });
        if(aktangezeigtefaecher.includes(abifaecher[i])){
            input.value=aktNoten[aktangezeigtefaecher.indexOf(abifaecher[i])]
        }
    }
    
}
/**
 * Core of the project: calculates/estimates the final grade based on the entered marks and writes it in "out"
 * @returns {null}
 */
function updateAbiNote(){
    const markTable=document.getElementById("marktable")
    const abiklausurTable=document.getElementById("abiplantable")
    let block1noten=[]
    for(let i=1;i<markTable.rows.length;i++){
        for(let j=1;j<markTable.rows[i].cells.length;j++){
            const td =markTable.rows[i].cells[j]
            const input=td.querySelector("input")
            if(input===null) continue
            if(input.value!=="") {
                block1noten.push(Number(input.value))
                if(td.classList.contains("lk")) block1noten.push(Number(input.value))
            }
        }
    }
    let block2noten=[]
    for(let i=1;i<abiklausurTable.rows[1].cells.length;i++){
        const td =abiklausurTable.rows[1].cells[i]
        const input=td.querySelector("input")
        if(input.value!=="") {
            block2noten.push(Number(input.value))
        }
    }
    const out=document.getElementById("abinote")
    if(block1noten.length==0){
        out.textContent="Note in Block 1 benötigt"
        return
    }
    if(block2noten.length==0){
        out.textContent="Note in Block 2 benötigt"
        return
    }
    const pflichtkurse=getpflichtkurse()
    const numMissingKurse=Math.max(35-pflichtkurse.size,0)
    const gewaehlteFaecher=getgewaehlteFaecher()
    const allKurse=getAllKurse()
    let übrigeKurse=[]
    allKurse.forEach((kurs)=>{
        if(!Array.from(pflichtkurse).map((a)=>keyed(a)).includes(keyed(kurs))) übrigeKurse.push(kurs)
    })
    übrigeKurse.sort((a,b)=>getPunkteVonKursen([b])-getPunkteVonKursen([a]))
    let block1kurse=übrigeKurse.splice(0,numMissingKurse)
    pflichtkurse.forEach((kurs)=>{block1kurse.push(kurs)})


    const numnocherlaubte=Math.max(40-block1kurse.length,0)

    const lks=Array.from(abiklausurTable.rows[0].cells).map((el)=>el.textContent).slice(1,3)
    lks.forEach((lk)=>{
        for(let i=0;i<4;i++){
            block1kurse.push([lk,i.toString()])
        }
        
    })

    let aktavr=0;
    for(let i=0;i<numnocherlaubte;i++){
        aktavr=getPunkteVonKursen(block1kurse)/block1kurse.length
        if(getPunkteVonKursen([übrigeKurse[0]])>aktavr) block1kurse.push(übrigeKurse.shift())
        else break
    }


    const block1punkte=Math.round(aktavr*40)
    const block2schnitt=avr(block2noten)
    const block2punkte=20*block2schnitt
    const punkteges=block1punkte+block2punkte
    const abischnitt=Math.max(Math.floor(10*(17/3-punkteges/180))/10,1.0)

    out.textContent=abischnitt
}
/**
 * Returns the sum of all marks from these courses. Estimates not given ones with the average of the subject or the global average if the subject doesnt contain any entered marks
 * @param {Array} list a list of courses for example [["Deutsch",0],["Mathe",3]]
 * @returns {number} sum of all marks
 */
function getPunkteVonKursen(list){
    let value =0
    const markTable=document.getElementById("marktable")
    list.forEach((kurs)=>{
        let mark=getcellfromcolumn(markTable,kurs[0],Number(kurs[1])+1).querySelector("input").value
        if(mark===""){
            let notLeereNoten=[]
            for(let i=1;i<5;i++){
                let helper=getcellfromcolumn(markTable,kurs[0],i).querySelector("input")
                if(helper===null)continue
                helper=helper.value
                if(helper!=="")notLeereNoten.push(Number(helper))
            }
            if(notLeereNoten.length!==0) value+=avr(notLeereNoten)
            else{
                const allKurse=getAllKurse()
                allKurse.forEach((kurs1)=>{
                    const helper=getcellfromcolumn(markTable,kurs1[0],Number(kurs1[1])+1).querySelector("input").value
                    if(helper!=="") notLeereNoten.push(Number(helper))
                })
                value+=avr(notLeereNoten)
            }
        }
        else value+=Number(mark)
    })
    return value
}
/**
 * Turns a cours into a string so sets can see when theyre equal
 * @param {Array} a Only use courses here!
 * @returns {string}
 */
function keyed(a){
    return a[0]+"|"+a[1]
}
/**
 * Returns the course described by the string. The reverse of "keyed".
 * @param {string} a Only use strings ur sure are ones coming from courses
 * @returns {Array}
 */
function dekeyed(a){
    return a.split("|")
}
/**
 * Callculates all courses ur obligated to include in your abi. Maximizes the final grade if multiple options are possible.
 * IMPORTANT: Only use when the course choice is valid, otherwise may cause problemes
 * @returns {Set}
 */
function getpflichtkurse(){
    let pflichtkurse=new Set([])
    const abifaecher=filterarr(Array.from(document.querySelectorAll(".dropdown-box")).map((El)=>El.textContent),faecher.map((a)=>a.label))
    abifaecher.forEach((fach)=>{
        for(let i=0;i<4;i++){
            pflichtkurse.add([fach,i])
        }
    })
    for(let i=0;i<4;i++){
        pflichtkurse.add(["Deutsch",i])
        pflichtkurse.add(["Mathe",i])
    }
    for(let i=2;i<4;i++){
        pflichtkurse.add(["Geschichte",i])
        pflichtkurse.add(["Sozialwissenschaften",i])
    }
    gewaehlteFaecher=getgewaehlteFaecher()
    const markTable=document.getElementById("marktable")
    let relFach=""
    if(gewaehlteFaecher.has("Religion")) relFach="Religion"
    else relFach="Philosophie"
    const relFachKursTable=[[relFach,0],[relFach,1],[relFach,2],[relFach,3]].sort((a,b)=>{
        valueA=getcellfromcolumn(markTable,relFach,a[1]+1).querySelector("input").value
        valueB=getcellfromcolumn(markTable,relFach,b[1]+1).querySelector("input").value
        return Number(valueA)-Number(valueB)
    })
    pflichtkurse.add(relFachKursTable[0])
    pflichtkurse.add(relFachKursTable[1])
    
    const gewaehltenawi=filterarr(Array.from(gewaehlteFaecher),["Physik","Biologie","Chemie"])
    const gewaehltefremd=filterarr(Array.from(gewaehlteFaecher),["Englisch","Französisch","Spanisch"])
    let fach1=null
    let fach2=null
    if(gewaehltenawi.length==2){
        fach1=gewaehltenawi[0]
        fach2=gewaehltenawi[1]
        
        for(let i=0;i<4;i++){
            pflichtkurse.add([gewaehltefremd[0],i])
        }
    }
    else if(gewaehltefremd.length==2){
        fach1=gewaehltefremd[0]
        fach2=gewaehltefremd[1]

        for(let i=0;i<4;i++){
            pflichtkurse.add([gewaehltenawi[0],i])
        }
    }
    const hilfsarr1=[[fach1,2],[fach1,3]]
    const hilfsarr2=[[fach2,2],[fach2,3]]
    const variante1=new Set([[fach1,0],[fach1,1],[fach1,2],[fach1,3],hilfsarr2[0],hilfsarr2[1]])
    const variante2=new Set([[fach2,0],[fach2,1],[fach2,2],[fach2,3],hilfsarr1[0],hilfsarr1[1]])
    if(getPunkteVonKursen(pflichtkurse.union(variante1))>getPunkteVonKursen(pflichtkurse.union(variante2))){
        variante1.forEach((kurs)=>pflichtkurse.add(kurs))
    }
    else{
        variante2.forEach((kurs)=>pflichtkurse.add(kurs))
    }

    let kunFach=""
    if(gewaehlteFaecher.has("Kunst")) kunFach="Kunst"
    else kunFach="Musik"
    let besteKurse=[[kunFach,0],[kunFach,1]]
    for(let i=1;i<2;i++){
        if(getPunkteVonKursen([[kunFach,i],[kunFach,i+1]])>getPunkteVonKursen(besteKurse)) besteKurse=[[kunFach,i],[kunFach,i+1]]
    }
    besteKurse.forEach((kurs)=>pflichtkurse.add(kurs))
    let pflichtKurseKeyed=new Set([])
    pflichtkurse.forEach((unkeyed)=>{pflichtKurseKeyed.add(keyed(unkeyed))})
    let output=new Set([])
    pflichtKurseKeyed.forEach((key)=>{output.add(dekeyed(key))})
    return output
}


function getothersubject(fach){
    if(fach=="kun") return "Musik"
    else if(fach=="mus") return "Kunst"
    else if(fach=="rel") return "Philosophie"
    else if(fach=="phi") return "Religion"
    else return ""
}


function closeAll() {
  document
    .querySelectorAll(".dropdown.open")
    .forEach((d) => d.classList.remove("open"));
}

/**
 * yeah i dont even know how to explain. Ig it does what you expect when the subject is clicked
 * @param {Element} fachEl 
 * @returns 
 */
function fachclicken(fachEl){
    //if(fachEl.classList.contains("nichtErlaubt")||document.getElementById("q"+(3-fachEl.dataset.year)+fachEl.dataset.value).classList.contains("nichtErlaubt")||getAbiFaecher().includes(fachEl.textContent)) return
    if(document.getElementById("q1"+fachEl.dataset.value).classList.contains("nichtErlaubt")||getAbiFaecher().includes(fachEl.textContent)) return
    if(fachEl.classList.contains("gewaehlt")){
        updateValidFaecher(fachEl);
        fachEl.classList.remove("gewaehlt");
    }
    else{
        updateValidFaecher(fachEl);
        fachEl.classList.add("gewaehlt");
    }
    updateFachwahlVeriOut()
}

/**
 * handles the event of a click on a subject which includes some logic like when you dont have a subject in q1 you cant have it in q2
 * @param {Element} fachEl 
 */
function fachclicked(fachEl){
    // if(pflicht.includes(getFachByLabel(fachEl.textContent).value)) return
    // if((fachEl.dataset.value=="mus"||fachEl.dataset.value=="kun"||fachEl.dataset.value=="phi"||fachEl.dataset.value=="rel")) {
    //     fachclicken(document.getElementById("q"+((fachEl.dataset.year-1)*(-1)+2)+fachEl.dataset.value))//bei so Kunst etc. auch andersrum
    // }
    if(fachEl.dataset.year==="2"){
        const fachElq1=document.getElementById("q1"+fachEl.dataset.value)
        if(!(fachElq1.classList.contains("gewaehlt")||fachEl.classList.contains("gewaehlt"))){
            fachclicken(fachElq1)//Q2 wahl bedingt Q1 wahl
        } 
    } 
    else if(fachEl.dataset.year==="1"){
        const fachElq2=document.getElementById("q2"+fachEl.dataset.value)
        if(fachEl.classList.contains("gewaehlt")&&fachElq2.classList.contains("gewaehlt")) fachclicken(fachElq2)
    }
    fachclicken(fachEl)
    updateMarktable()
}

// 3) Builds one dropdown inside the given empty <div class="dropdown">
function createFachDropdown(root) {
    const name =root.dataset.name;
    const placeholder=root.dataset.placeholder;
    abiFaecherValues[name]=null;

    const box=document.createElement("div");
    box.className="dropdown-box";
    box.textContent=placeholder;

    const list=document.createElement("ul");
    list.className="dropdown-list";

    abifaecher.forEach((opt)=>{
        const li=document.createElement("li");
        li.textContent=opt.label;
        li.addEventListener("click",()=>{
            const fach=getFachByLabel(li.textContent);

            abiFaecherValues[name]=opt.value;
            root.classList.remove("open");
            updateAbiVeriOut()
            for(let i=0;i<2;i++){
                const fachEl=document.getElementById("q"+(i+1)+opt.value)

                if(["kun","mus","phi","rel"].includes(opt.value)){
                    fachEl.classList.remove("nichtErlaubt")
                    if(i===1) fachclicked(fachEl)
                }
                else fachEl.classList.add("gewaehlt")
            }
            box.textContent=li.textContent;


            
            updateMarktable()
            updateAbiVermutungen()
        });
        list.appendChild(li);
    });


    box.addEventListener("click",()=>{
        closeAll();
        root.classList.add("open");
    });
    root.append(box,list);
};

document.addEventListener("click", (event) => {
  if (!event.target.closest(".dropdown")) closeAll();
});
//creates the dropdown boxes
document.querySelectorAll(".dropdown").forEach(createFachDropdown);


//creates the subject choice table
const faechertable=document.getElementById("faechertable");
faecher.forEach((fach)=>{
    for(let i=0;i<2;i++){
        const th=document.createElement("th");
        faechertable.rows[i].appendChild(th);
        th.textContent=fach.label;
        th.className="clickableFach";
        th.id="q"+(i+1)+fach.value;
        th.dataset.year=i+1;
        th.dataset.value=fach.value;
        if(pflicht[i].includes(fach.value)) {
            th.classList.add("pflicht")
            th.classList.add("gewaehlt")
        }
        else if(unmoeglich[i].includes(fach.value)){
            th.classList.add("nichtErlaubt")
        }
        else{
            th.addEventListener("click",(event)=>{
                element=event.currentTarget;
                fachclicked(element);
            })
        }
    }

})
//creates the marktable which also updates the expectationtable btw
updateMarktable()


//OLD CODE
// const marktable=document.getElementById("marktable")
// const header=marktable.rows[0]
// faecher.forEach((fach)=>{
//     const th =document.createElement("th");
//     header.appendChild(th);
//     th.textContent=fach.label;
//     let isInAnAgf=false;
//     for(let i=0;i<agf.length;i++){
//         if(agf[i].includes(fach.value)) {
//             th.className="agf"+(i+1)
//             isInAnAgf=true
//         }
//     }
//     if(!isInAnAgf) th.className="noagf"
// })
// for(let i=0;i<faecher.length;i++){
//     for(let j=1;j<marktable.rows.length;j++){
//         const td=document.createElement("td")
//         marktable.rows[j].appendChild(td)
//         if((faecher[i].value==="sow"&&(j===1||j===2))||faecher[i].value==="ges"&&(j===3||j===4)) td.textContent="-----"
//     }
// }




//claudes Schneeflocken


  const canvas = document.getElementById("snow");
  const ctx = canvas.getContext("2d");
  const FLAKE_COUNT = 150;
  let flakes = [];
  let width = 0, height = 0, t = 0;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeFlake(randomY) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: 1 + Math.random() * 3,
      speed: 0.5 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
    };
  }

  function frame() {
    t += 0.01;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath();
    for (const f of flakes) {
      f.y += f.speed;
      f.x += Math.sin(t + f.phase) * 0.5;
      if (f.y > height + 10) Object.assign(f, makeFlake(false));
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;
      ctx.moveTo(f.x + f.r, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    }
    ctx.fill();
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  resize();
  flakes = Array.from({ length: FLAKE_COUNT }, () => makeFlake(true));
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(frame);
  }
