let button1=document.querySelectorAll(".box");
let button2=document.querySelector(".newgame");
let reset=document.querySelector("#reset");
let para=document.querySelector("#msg");
let turnO=0;
let didwin=false;
let winpattern=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const checkWinner=()=>{
    for(let pattern of winpattern){
        //console.log(pattern[0],pattern[1],pattern[2]);
        //console.log(button1[pattern[0]].innerText,button1[pattern[1]].innerText,button1[pattern[2]].innerText);
        let pos1val=button1[pattern[0]].innerText;
        let pos2val=button1[pattern[1]].innerText;
        let pos3val=button1[pattern[2]].innerText;
        if(pos1val!="" && pos2val!="" && pos3val!=""){
            if(pos1val==pos2val && pos2val==pos3val){
                para.innerText=`winner ${pos1val}`;
                button1.forEach((element)=>{
                    element.disabled=true;
                    didwin=true;
                })
            }
        }
    }
    return true;
}
button1.forEach((element)=>{
    element.addEventListener("click",()=>{
        turnO++;
        if(turnO%2!=0){element.innerText="X";}
        else{element.innerText="O";}
        element.disabled=true; //to disable the button
        checkWinner();
    })
})
button2.addEventListener("click",()=>{
    button1.forEach((element)=>{
        element.innerText="";
        element.disabled=false;
        para.innerText="new game started";
    })
})
let button3=document.querySelector("#reset");
button3.addEventListener("click",()=>{
    button1.forEach((element)=>{
        element.innerText="";
        element.disabled=false;
        para.innerText="game has been reset";
    })
})