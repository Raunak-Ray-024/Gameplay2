console.log("Welcome to Tic Tac Toe")
let music = new Audio ("kidgame.mp3")
let audioTurn= new Audio("gbackground.wav")
let gameover= new Audio("gover.mp3")
let turn="X"

let isgameover=false;
//Function to change  the turn
const changeTurn=()=>{
    return turn==="X" ? "O": "X"
}
//Function to check Win
const checkWin=()=>{
    let boxtext=document.getElementsByClassName('boxtext');
    let wins=[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ]
    wins.forEach(e =>{
        if ((boxtext[e[0]].innerText===boxtext[e[1]].innerText)&& 
        (boxtext[e[2]].innerText===boxtext[e[1]].innerText)&&
        (boxtext[e[0]].innerText!=="")){
            document.querySelector('.info').innerText=boxtext[e[0]].innerText+"won"
            isgameover=true;
            document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width="200px"
        }
    })
}

//Main logic
music.play()
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element=>{
    let boxtext=element.querySelector ('.boxtext');
    element.addEventListener('click',()=>{
        if(boxtext.innerText===''){
            boxtext.innerText=turn;
            turn=changeTurn();
            audioTurn.play();
            checkWin();
            if(!isgameover){
                // gameover.play();
             document.getElementsByClassName("info")[0].innertext= "Turn for" + turn;
             
        }
       
    }

    })
})
//reset
reset.addEventListener('click',()=>{
    let boxtexts = document.querySelectorAll('.boxtext');
    Array.from(boxtexts).forEach(element=>{
        element.innerText=""
    });
    turn="X"
    isgameover=false
    document.getElementsByClassName("info")[0].innertext= "Turn for" + turn;
    document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width="200px"
})