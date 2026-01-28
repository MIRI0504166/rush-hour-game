let isEnter=true;
let status=document.getElementById("status");
let createCount=document.getElementById("createCount");
let enterCount=document.getElementById("enterCount");
let form=document.getElementById("form");
let email=document.getElementById("email");
let mail=document.getElementById("mail");
let colorForm="white";
let colorDifferent=" rgb(171, 203, 252)";
let password=document.getElementById("passWord");
let nameUser=document.getElementById("name");
let inputName;
let inputPass;
let inputMail;
//#region 

//localStorage.setItem('mainKey','0');
//אני לא מצליחה לבטל מצב של שדה חובה
//איך יוצרים אילוצים לסיסמה
//הפונקציה מחליפה מצב כניסה ממשתמש מוכר לחדש
function createCountFunc()
{
    if(isEnter)
    {
        status.style.flexDirection="row-reverse"
        createCount.style.backgroundColor=colorForm;
        enterCount.style.backgroundColor=colorDifferent;
        email.style.display="block";
        mail.style.display="block";
        isEnter=false;
        email.setAttribute('required','true');
    }
}
//הפונקציה מחליפה מצב כניסה ממשתנה חדש למוכר
function enterCountFunc()
{
    if(!isEnter)
    {
        status.style.flexDirection="row"
        createCount.style.backgroundColor=colorDifferent;
        enterCount.style.backgroundColor=colorForm;
        email.style.display="none";
        mail.style.display="none";
        email.removeAttribute("required")
        isEnter=true;
    }
}
//#endregion
//הוספת אירועים- בלור
password.addEventListener('blur',onBlurPass);
nameUser.addEventListener('blur',onBlurName);
email.addEventListener('blur',onBlurEmail);
//בHTML הוספת לטופס את האירוע סבמיט ומחיקת הברירת מחדל שנמצאת  
document.querySelector('form').addEventListener('submit',function(event){
        event.preventDefault();
        checkToSend();
})
function onBlurPass()
{
    inputPass=password.value;
}
function onBlurName()
{
    inputName=nameUser.value;
}
function onBlurEmail()
{
    inputMail=email.value;
}


 function checkToSend()
 {
    onBlurPass();
    console.log("ghjkl "+inputPass);
    let countKey=(Number)(localStorage.getItem("keyMain"));
    console.log(countKey);
    let flag=false;
    let i;
    for(i=1;i<=countKey;i++)
        {
            if(inputPass===localStorage.getItem(`password${i}`))
                {
                    flag=true;
                    break;
                }
                else
                {
                    console.log("="+localStorage.getItem(`password${i}`))
                }
        }
    if(isEnter)//אם משתמש רשום- התחברות
    {
        if(flag)//האם הסיסמא שהכניס נמצאה
        {
            if(localStorage.getItem(`name${i}`)===inputName)
            {
                let nowUser=i;
                localStorage.setItem("nowUser",nowUser);
                //העברה לדף המשחק
                window.location.href='../html/gameBoard.html'
                //לעדכן את לוח המשחק בהתאם
            }
            else
                alert("השם לא תואם לסיסמא");
        }
        else
        alert("המשתמש לא מוכר");
    }
    else//משתמש חדש
    {
        if(!flag)//לא נמצאה סיסמא כזו
        {
            countKey++;
            let nowUser=countKey;
            localStorage.setItem("nowUser",nowUser);
            localStorage.setItem("keyMain",countKey);
            localStorage.setItem(`name${countKey}`,inputName);
            localStorage.setItem(`mail${countKey}`,inputMail);
            localStorage.setItem(`password${countKey}`,inputPass);
            let userTickets=new Array(40);
            localStorage.setItem(`userTickets${countKey}`,JSON.stringify(userTickets));
            //העברה לדף המשחק
            window.location.href='../html/gameBoard.html'
        }
        else
            alert("קיימת סיסמא כזו במערכת");
    }
 }

//localStorage.setItem('keyMain','0');