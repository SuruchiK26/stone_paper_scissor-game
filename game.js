// let input=["stone", "paper", "scissor"];
// let userI=prompt("Enter stone, Paper or scissor:").toLowerCase();
// let cpuI=input[Math.floor(Math.random()*3)];  //generate 0,1,2
// // let input=["stone", "paper", "scissor"]
// const match=(userI,cpuI)=>{
//   if(userI==cpuI){
//      console.log("Both chooses same. The game is tie"
//   }else if(userI=="stone" && cpuI=="paper"){
//      console.log("cpu is winner"
//   }else if(userI=="stone" && cpuI=="scissor"){
//      console.log("user is winner"
//   }else if(userI=="paper" && cpuI=="stone"){
//      console.log("user is winner"
//   }else if(userI=="paper" && cpuI=="scissor"){
//      console.log("cpu is winner"
//   }else if(userI=="scissor" && cpuI=="paper"){
//      console.log("user is winner"
//   }else if(userI=="scissor" && cpuI=="stone"){
//      console.log("cpu is winner"
//   }
// }
// let result=match(userI,cpuI)
// console.log(`cpu:${cpuI} \n user:${userI} \n ${result}`)

let userscore =0;
let computerscore=0;
const choices=document.querySelectorAll(".choice")
const msg=document.getElementById("msg")
const userscorepara=document.getElementById("user-score")
const computerscorepara=document.getElementById("computer-score")
const button=document.getElementsByTagName("button");



// .generate computer choice
const gencompchoice=() => {
  const options=['stone','paper','scissor'];
  const random=Math.floor(Math.random()*3);
  return options[random];
  
}

// game logic
const playgame=(userchoice) => {
  console.log("user choice : " + userchoice);
  const compchoice = gencompchoice();
  console.log("computer choice : " + compchoice);

  
    if(userchoice==compchoice){
      console.log('This is tie');
      msg.innerHTML=`The match is tie. You choose ${userchoice} and computer choose ${compchoice}`
    }else if(userchoice=='stone'&&compchoice=='scissor' || userchoice=='scissor'&&compchoice=='paper' || userchoice=='paper'&&compchoice=='stone'){
      console.log('You won !');
      msg.innerHTML=`You won ! You choose ${userchoice} and computer choose ${compchoice}`
      userscore++;
      userscorepara.innerHTML=userscore;
      button.style.backgroundcolor="green"
      
    }else{
      console.log('Computer is winner');
      msg.innerHTML=`You lose ! You choose ${userchoice} and computer choose ${compchoice}`
      computerscore++;
      computerscorepara.innerHTML=computerscore;
      button.style.backgroundcolor="red"
    }
  

}



choices.forEach((choice) => {
  // console.log(choice)
    choice.addEventListener("click",() => {
      const userchoice=choice.getAttribute("id");
      playgame(userchoice);
      // const result=match(userchoice,compchoice);
      // console.log(result);

      
    });
});

