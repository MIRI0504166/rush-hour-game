//הפונקציה ממקמת בגריד את כל הדיבים- הריבועים הפנימיים
// function placeDivInGrid() {
//     for (let i = 0; i < 36; i++) {
//         let square = document.getElementById(`square${i+1}`);
//         let c=parseInt(i % 6 + 1);
//         let cc=c+1;
//         let r=parseInt(i / 6 + 1);
//         let rr=r+1;
//         square.style.gridColumn = `${c}/{cc}`;
//         square.style.grid = `${r}/{rr}`;
//         console.log(`${r}`);}

// }

    // let board = document.getElementById("board");
    // let square10 = document.getElementById("square10");
    // let square16 = document.getElementById("square16");
    // let square22 = document.getElementById("square22");
    // let img = document.createElement("img");
    // img.src = cars.yellowTrucH;
    // img.style.width = "100px";
    // img.style.height = "300px";
    // board.appendChild(img);
    // console.log(img);
    // // img.style.position="absolute";
    // img.style.zIndex = 3;
    // img.style.gridRow = 2;
    // img.style.gridColumn = 4;
    // square10.style.display = "none";
    // square16.style.display = "none";
    // square22.style.display = "none";


//העתקה עמוקה למערך הכרטיס הנוכחי-מקבלת אינדקס של הכרטיס ממערך הכרטיסים ומעתיקה את המכוניות לאוביקט חדש


//הפונקציה עוברת על מראה הלוח ואיפה שיש מכוניות אומר לו דיספלי-נאן
function displayNon() {
    for (let i = 0; i < showBoard.length; i++) {
        if (showBoard[i] !== undefined) {
            let t = i + 1;
            let square = document.getElementById(`square${t}`);
            square.style.display = "none";
        }
    }
}

// function clickOnCar(carimg,showBoard)
// {
//     let carimg1=carimg;//המכונית- העתקה רדודה
//     let height1=carimg.h;//גודלה-אורך ורוחב
//     let width1=carimg.w;
//     console.log(carimg1,height1,width1);
//     //if(carimg.)
// }

//timer
let seconds=0,minute=0,timer;
timer=document.getElementById("timer");
function f4()
{
    setTimeout()
}
function f5()
{
    seconds++;
    minute=seconds%60;
    if((seconds%60)/10!==0)
    {
        if((minute%60)/10!==0)
        {
            timer.innerHTML=`minute%60:seconds%60`
        }
        else
        {
            timer.innerHTML=`0minute%60:seconds%60`
        }
    }
    else
    {
        if((minute%60)/10!==0)
        {
            timer.innerHTML=`minute%60:0seconds%60`
        }
        else
        {
            timer.innerHTML=`0minute%60:0seconds%60`
        }
    }
}
// let minutes=0;
// let seconds=0;
// function reasetTimer()
// {
//     clearTimeout(time);
//     minutes=0;
//     seconds=0;
//     console.log(time+"  time1")
//     //if(time===null)
//         updateTimer();
// }
// let time=null;
// function updateTimer()
// {
//     setTimeout(() => {
//       f();
//     }, 1000);
// }
// function f()
// {
//     document.getElementById("timer").innerText=(minutes<10?"0"+minutes:minutes)+':'+(seconds<10?"0"+seconds:seconds);
//     seconds++;
//     console.log(time+"  time2")
//     if(seconds>=60)
//     {
//         seconds=0;
//         minutes++;
//     }
// }
//==========================================
// let minutes=0;
// let seconds=0;
// function reasetTimer()
// {
//     minutes=0;
//     seconds=0;
//     updateTimer();
// }
// function updateTimer()
// {
//     sec=1000;
//     seconds++;
//     if(seconds>=60)
//     {
//         seconds=0;
//         minutes++;
//     }
//     document.getElementById("timer").innerText=(minutes<10?"0"+minutes:minutes)+':'+(seconds<10?"0"+seconds:seconds);
//     setTimeout(() => {
//         updateTimer();
//     }, sec);
// }
//==========================================