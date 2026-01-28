//אוביקט מכוניות
const cars = {
    redW: "../imges/redW (2).png",
    redH: "../imges/‏‏redhight.png",
    blueH: "../imges/blueH.png",
    blueW: "../imges/blueW.png",
    blackH: "../imges/blackH.png",
    blackW: "../imges/blackW.png",
    whiteH: "../imges/whiteH.png",
    whiteW: "../imges/whiteW.png",
    yellowH: "../imges/yellowH.png",
    yellowW: "../imges/yellowW.png",
    greenH: "../imges/‏‏greenhight.png",
    greenW: "../imges/greenwidth.png",
    greenYellowW: "../imges/greenYellowidth.png",
    greenYellowH: "../imges/‏‏greenYellohight.png",
    lightBlueH: "../imges/lightBluehight.png",
    lightBlueW: "../imges/‏‏lightBluewidtht.png",
    orangeH: "../imges/‏‏orangehight.png",
    orangeW: "../imges/orangewidtht.png",
    peorpleH: "../imges/peorplehight.png",
    peorpleW: "../imges/‏‏peorplewidth.png",
    pinkPeorpleH: "../imges/pinkPeorplehight.png",
    pinkPeorpleW: "../imges/‏‏pinkPeorplewidth.png",
    turkizH: "../imges/‏‏turkizhight.png",
    turkizW: "../imges/turkizwidth.png",
    yellowTrucH: "../imges/yelloTruck1.png",
    yellowTrucW: "../imges/‏‏yelloTruck1 - עותק.png",
    greenTrucH: "../imges/greenTruckH.png",
    greenTrucW: "../imges/greenTruckW.png",
    blueTrucH: "../imges/blueTruckH.png",
    blueTrucW: "../imges/blueTruckW.png",
    grayTrucH: "../imges/grayTruckH.png",
    grayTrucW: "../imges/grayTruckW.png",
};
//כל המשתנים הגלובלים
const tickets = []; //מערך הכרטיסים
let showBoard = []; //מראה הלוח הנוכחי
let deepCopy; //העתקה עמוקה של הכרטיס
let board = document.getElementById('board'); //הלןח של המשחק
let nowCard = 0; //מספר הכרטיס הנוכחי
//let x = 0;//לא ברור לי מה זה
let b1 = true; //האם הכרטיס הוא שלב הראשון
let b11 = true; //האם הכרטיס הוא שלב השני
let b21 = true; //האם הכרטיס הוא שלב השלישי
let b31 = true; //האם הכרטיס הוא שלב הרביעי
let isFlick = false; //האם זו לחיצה להזזה של מכונית או בחירה של מכונית
let car; //תופס את המכונית שנלחצה
let card1; //הדיב של הכרטיס 
let nowUser = (Number)(localStorage.getItem("nowUser")); //תופס את מספר המשתמש הנוכחי
let arrTickUser = JSON.parse(localStorage.getItem(`userTickets${nowUser}`)); //תופס את מערך הכרטיסים של המשתמש הנוכחי
let seconds = 0;
let minutes = 0;
let timer = null;

//מערך הכרטיסים
//#region 

//#region 

tickets[0] = new Array(8);
tickets[0] = [{
        car: cars.greenW,
        r: 1,
        c: 1,
        h: 100,
        w: 200
    },
    {
        car: cars.grayTrucH,
        r: 2,
        c: 1,
        h: 300,
        w: 100
    },
    {
        car: cars.orangeH,
        r: 5,
        c: 1,
        h: 200,
        w: 100
    },
    {
        car: cars.redW,
        r: 3,
        c: 2,
        h: 100,
        w: 200
    },
    {
        car: cars.blueTrucH,
        r: 2,
        c: 4,
        h: 300,
        w: 100
    },
    {
        car: cars.yellowTrucH,
        r: 1,
        c: 6,
        h: 300,
        w: 100
    },
    {
        car: cars.lightBlueW,
        r: 5,
        c: 5,
        h: 100,
        w: 200
    },
    {
        car: cars.greenTrucW,
        r: 6,
        c: 3,
        h: 100,
        w: 300
    },
]
tickets[1] = new Array(11);
tickets[1] = [{
        car: cars.greenYellowH,
        r: 1,
        c: 1,
        h: 200,
        w: 100
    },
    {
        car: cars.redW,
        r: 3,
        c: 1,
        h: 100,
        w: 200
    },
    {
        car: cars.blueTrucW,
        r: 4,
        c: 1,
        h: 100,
        w: 300
    },
    {
        car: cars.greenW,
        r: 6,
        c: 1,
        h: 100,
        w: 200
    },
    {
        car: cars.pinkPeorpleH,
        r: 5,
        c: 3,
        h: 200,
        w: 100
    },
    {
        car: cars.orangeH,
        r: 2,
        c: 4,
        h: 200,
        w: 100
    },
    {
        car: cars.yellowTrucW,
        r: 1,
        c: 4,
        h: 100,
        w: 300
    },
    {
        car: cars.grayTrucH,
        r: 2,
        c: 6,
        h: 300,
        w: 100
    },
    {
        car: cars.lightBlueH,
        r: 3,
        c: 5,
        h: 200,
        w: 100
    },
    {
        car: cars.peorpleW,
        r: 5,
        c: 5,
        h: 100,
        w: 200
    },
    {
        car: cars.blackW,
        r: 6,
        c: 4,
        h: 100,
        w: 200
    },
]
tickets[2] = new Array(6);
tickets[2] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 4,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.orangeH,
    r: 5,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueW,
    r: 6,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 3,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 4,
    c: 6,
    h: 300,
    w: 100,
}];
tickets[3] = new Array(7);
tickets[3] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 1,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.greenH,
    r: 4,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.greenTrucW,
    r: 6,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.yellowH,
    r: 5,
    c: 6,
    h: 200,
    w: 100,
}];
tickets[4] = new Array(11);
tickets[4] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 5,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.greenTrucW,
    r: 4,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucH,
    r: 2,
    c: 5,
    h: 300,
    w: 100,
}, {
    car: cars.yellowH,
    r: 1,
    c: 6,
    h: 200,
    w: 100,
}, {
    car: cars.blackH,
    r: 3,
    c: 6,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowW,
    r: 6,
    c: 5,
    h: 100,
    w: 200,
}]
tickets[5] = new Array(11);
tickets[5] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeH,
    r: 1,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.pinkPeorpleW,
    r: 4,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.peorpleH,
    r: 4,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blackH,
    r: 5,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.greenTrucH,
    r: 3,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.yellowTrucH,
    r: 2,
    c: 5,
    h: 300,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 6,
    c: 4,
    h: 100,
    w: 300,
}]
tickets[6] = new Array(9);
tickets[6] = [{
        car: cars.greenYellowH,
        r: 1,
        c: 2,
        h: 200,
        w: 100
    },
    {
        car: cars.redW,
        r: 3,
        c: 2,
        h: 100,
        w: 200
    },
    {
        car: cars.orangeW,
        r: 1,
        c: 3,
        h: 100,
        w: 200
    },
    {
        car: cars.peorpleH,
        r: 2,
        c: 4,
        h: 200,
        w: 100
    },
    {
        car: cars.lightBlueH,
        r: 1,
        c: 5,
        h: 200,
        w: 100
    },
    {
        car: cars.pinkPeorpleH,
        r: 1,
        c: 6,
        h: 200,
        w: 100
    },
    {
        car: cars.greenH,
        r: 3,
        c: 6,
        h: 200,
        w: 100
    },
    {
        car: cars.yellowW,
        r: 4,
        c: 3,
        h: 100,
        w: 200
    },
    {
        car: cars.whiteH,
        r: 5,
        c: 4,
        h: 200,
        w: 100
    },
]
tickets[7] = new Array(14);
tickets[7] = [{
        car: cars.greenYellowW,
        r: 1,
        c: 4,
        h: 100,
        w: 200
    },
    {
        car: cars.orangeW,
        r: 2,
        c: 3,
        h: 100,
        w: 200
    },
    {
        car: cars.lightBlueH,
        r: 2,
        c: 5,
        h: 200,
        w: 100
    },
    {
        car: cars.yellowTrucH,
        r: 1,
        c: 6,
        h: 300,
        w: 100,
    },
    {
        car: cars.blackW,
        r: 4,
        c: 5,
        h: 100,
        w: 200,
    },
    {
        car: cars.grayTrucW,
        r: 5,
        c: 4,
        h: 100,
        w: 300,
    },
    {
        car: cars.blueTrucW,
        r: 6,
        c: 4,
        h: 100,
        w: 300,
    },
    {
        car: cars.peorpleH,
        r: 3,
        c: 3,
        h: 200,
        w: 100
    },
    {
        car: cars.pinkPeorpleH,
        r: 3,
        c: 4,
        h: 200,
        w: 100
    },
    {
        car: cars.yellowH,
        r: 5,
        c: 3,
        h: 200,
        w: 100
    },
    {
        car: cars.redW,
        r: 3,
        c: 1,
        h: 100,
        w: 200
    },
    {
        car: cars.greenW,
        r: 4,
        c: 1,
        h: 100,
        w: 200
    },
    {
        car: cars.whiteW,
        r: 5,
        c: 1,
        h: 100,
        w: 200
    },
    {
        car: cars.turkizW,
        r: 6,
        c: 1,
        h: 100,
        w: 200
    },
]
tickets[8] = new Array(12);
tickets[8] = [{
        car: cars.greenYellowH,
        r: 1,
        c: 2,
        h: 200,
        w: 100
    },
    {
        car: cars.redW,
        r: 3,
        c: 1,
        h: 100,
        w: 200
    },
    {
        car: cars.grayTrucH,
        r: 4,
        c: 1,
        h: 300,
        w: 100,
    },
    {
        car: cars.blueTrucW,
        r: 4,
        c: 2,
        h: 100,
        w: 300,
    },
    {
        car: cars.blackH,
        r: 5,
        c: 3,
        h: 200,
        w: 100,
    },
    {
        car: cars.orangeW,
        r: 1,
        c: 3,
        h: 100,
        w: 200
    },
    {
        car: cars.lightBlueW,
        r: 1,
        c: 5,
        h: 100,
        w: 200
    },
    {
        car: cars.peorpleW,
        r: 2,
        c: 5,
        h: 100,
        w: 200
    },
    {
        car: cars.pinkPeorpleH,
        r: 2,
        c: 4,
        h: 200,
        w: 100
    },
    {
        car: cars.yellowTrucH,
        r: 3,
        c: 5,
        h: 300,
        w: 100,
    },
    {
        car: cars.greenH,
        r: 3,
        c: 6,
        h: 200,
        w: 100
    },
    {
        car: cars.whiteH,
        r: 5,
        c: 6,
        h: 200,
        w: 100
    },
]
tickets[9] = new Array(12);
tickets[9] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleW,
    r: 2,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 3,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.peorpleH,
    r: 5,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.blackW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.turkizW,
    r: 6,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueW,
    r: 1,
    c: 5,
    h: 100,
    w: 200,
}]
//#endregion
//כל החלק השני
//#region 
tickets[10] = new Array(8);
tickets[10] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 1,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.orangeH,
    r: 4,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.greenTrucW,
    r: 6,
    c: 3,
    h: 100,
    w: 300,
}, {
    car: cars.peorpleH,
    r: 5,
    c: 6,
    h: 200,
    w: 100,
}]
tickets[11] = new Array(8);
tickets[11] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.orangeW,
    r: 1,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueH,
    r: 5,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 3,
    h: 300,
    w: 100,
}, {
    car: cars.greenTrucW,
    r: 6,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 4,
    h: 100,
    w: 300,
}]
tickets[12] = new Array(13);
tickets[12] = [{
    car: cars.redW,
    r: 3,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeW,
    r: 1,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueH,
    r: 1,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 2,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueH,
    r: 3,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 4,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.yellowW,
    r: 6,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.blackH,
    r: 5,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.greenYellowW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.whiteW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.peorpleW,
    r: 6,
    c: 5,
    h: 100,
    w: 200,
}]
tickets[13] = new Array(12);
tickets[13] = [{
    car: cars.redW,
    r: 3,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleH,
    r: 3,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.turkizH,
    r: 3,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.whiteW,
    r: 4,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 3,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 3,
    c: 6,
    h: 200,
    w: 100,
}, {
    car: cars.blackW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.yellowH,
    r: 5,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}]
tickets[14] = new Array(12);
tickets[14] = [{
    car: cars.redW,
    r: 3,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.orangeW,
    r: 1,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleW,
    r: 2,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 2,
    c: 5,
    h: 300,
    w: 100,
}, {
    car: cars.greenTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.blackW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.yellowW,
    r: 6,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.whiteW,
    r: 6,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenH,
    r: 4,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueH,
    r: 4,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 3,
    c: 2,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucH,
    r: 3,
    c: 1,
    h: 300,
    w: 100,
}]
tickets[15] = new Array(11);
tickets[15] = [{
    car: cars.redW,
    r: 3,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeW,
    r: 1,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueH,
    r: 1,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 2,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.greenH,
    r: 3,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.blackW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 3,
    c: 3,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.blueW,
    r: 2,
    c: 3,
    h: 100,
    w: 200,
}]
tickets[16] = new Array(12);
tickets[16] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenH,
    r: 1,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.orangeW,
    r: 2,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleH,
    r: 3,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueW,
    r: 4,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucW,
    r: 5,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.greenTrucW,
    r: 6,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.grayTrucH,
    r: 4,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.whiteH,
    r: 5,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.blackH,
    r: 5,
    c: 6,
    h: 200,
    w: 100,
}]
tickets[17] = new Array(9);
tickets[17] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 3,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.pinkPeorpleW,
    r: 5,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenTrucW,
    r: 6,
    c: 1,
    h: 100,
    w: 300,
}]
tickets[18] = new Array(8);
tickets[18] = [{
    car: cars.redW,
    r: 3,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.orangeW,
    r: 1,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.blackH,
    r: 2,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 3,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.whiteW,
    r: 4,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 5,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.greenH,
    r: 4,
    c: 5,
    h: 200,
    w: 100,
}]
tickets[19] = new Array(10);
tickets[19] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.orangeW,
    r: 2,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.pinkPeorpleH,
    r: 3,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueH,
    r: 2,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 5,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.greenW,
    r: 5,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 3,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 6,
    c: 4,
    h: 100,
    w: 300,
}]
//#endregion
//כל השלב השלישי
//#region 
tickets[20] = new Array(7);
tickets[20] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.orangeH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.greenTrucW,
    r: 6,
    c: 4,
    h: 100,
    w: 300,
}]

tickets[21] = new Array(12);
tickets[21] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleW,
    r: 4,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.turkizH,
    r: 5,
    c: 6,
    h: 200,
    w: 100,
}, {
    car: cars.greenH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.blueW,
    r: 5,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucW,
    r: 6,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.orangeH,
    r: 2,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 4,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.blackH,
    r: 5,
    c: 1,
    h: 200,
    w: 100,
}]

tickets[22] = new Array(10);
tickets[22] = [{
    car: cars.redW,
    r: 3,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 3,
    h: 100,
    w: 300,
}, {
    car: cars.grayTrucH,
    r: 1,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.greenH,
    r: 2,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.orangeW,
    r: 2,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueH,
    r: 4,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 4,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleW,
    r: 4,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucW,
    r: 6,
    c: 3,
    h: 100,
    w: 300,
}, {
    car: cars.turkizW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}]
tickets[23] = new Array(10);
tickets[23] = [{
    car: cars.redW,
    r: 3,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.orangeW,
    r: 1,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.greenH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueH,
    r: 2,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 3,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.blueW,
    r: 4,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 5,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.whiteW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.peorpleH,
    r: 3,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.blackH,
    r: 5,
    c: 5,
    h: 200,
    w: 100,
}];
tickets[24] = new Array(13);
tickets[24] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleW,
    r: 2,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 3,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.greenH,
    r: 5,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.blackH,
    r: 5,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueW,
    r: 1,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 3,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.whiteW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.yellowW,
    r: 6,
    c: 5,
    h: 100,
    w: 200,
}]
tickets[25] = new Array(12);
tickets[25] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.orangeH,
    r: 2,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 4,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.greenTrucW,
    r: 4,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.greenH,
    r: 5,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.whiteW,
    r: 6,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.blackH,
    r: 5,
    c: 6,
    h: 200,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 3,
    c: 6,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 5,
    h: 300,
    w: 100,
}, {
    car: cars.lightBlueH,
    r: 2,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 4,
    h: 100,
    w: 300,
}]
tickets[26] = new Array(10);
tickets[26] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.orangeW,
    r: 1,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleH,
    r: 3,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.greenH,
    r: 5,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 4,
    h: 300,
    w: 100,
}, {
    car: cars.peorpleW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 3,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.greenTrucW,
    r: 6,
    c: 4,
    h: 100,
    w: 300,
}]
tickets[27] = new Array(12);
tickets[27] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 3,
    h: 300,
    w: 100,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.orangeW,
    r: 2,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueH,
    r: 4,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 4,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.greenW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.blackW,
    r: 6,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.greenTrucW,
    r: 5,
    c: 3,
    h: 100,
    w: 300,
}, {
    car: cars.peorpleW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucH,
    r: 4,
    c: 6,
    h: 300,
    w: 100,
}]
tickets[28] = new Array(12);
tickets[28] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.greenYellowH,
    r: 2,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueTrucH,
    r: 1,
    c: 5,
    h: 300,
    w: 100,
}, {
    car: cars.orangeH,
    r: 3,
    c: 6,
    h: 200,
    w: 100,
}, {
    car: cars.blueH,
    r: 5,
    c: 6,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.blackH,
    r: 5,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.whiteW,
    r: 4,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 5,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueH,
    r: 4,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucW,
    r: 6,
    c: 1,
    h: 100,
    w: 300,
}]
tickets[29] = new Array(10);
tickets[29] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucW,
    r: 1,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.orangeH,
    r: 2,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueW,
    r: 4,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleW,
    r: 4,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.peorpleW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 6,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucH,
    r: 4,
    c: 6,
    h: 300,
    w: 100,
}]
//#endregion
//#region 
tickets[30] = new Array(11);
tickets[30] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.turkizW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.orangeH,
    r: 2,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.peorpleH,
    r: 3,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.greenW,
    r: 5,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucH,
    r: 4,
    c: 3,
    h: 300,
    w: 100,
}, {
    car: cars.pinkPeorpleW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 3,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.greenTrucW,
    r: 6,
    c: 4,
    h: 100,
    w: 300,
}]
tickets[31] = new Array(11);
tickets[31] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 4,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 3,
    h: 300,
    w: 100,
}, {
    car: cars.orangeH,
    r: 1,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueW,
    r: 1,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.yellowH,
    r: 4,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleW,
    r: 4,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.blackH,
    r: 5,
    c: 4,
    h: 200,
    w: 100,
}]
tickets[32] = new Array(12);
tickets[32] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.greenTrucH,
    r: 1,
    c: 3,
    h: 300,
    w: 100,
}, {
    car: cars.orangeW,
    r: 1,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.yellowH,
    r: 4,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.pinkPeorpleW,
    r: 4,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 5,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucW,
    r: 6,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.whiteW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.blackH,
    r: 5,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 5,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 4,
    c: 6,
    h: 300,
    w: 100,
}]
tickets[33] = new Array(12);
tickets[33] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.greenTrucW,
    r: 1,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.peorpleH,
    r: 5,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.yellowW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.whiteW,
    r: 6,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleH,
    r: 4,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueH,
    r: 3,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.orangeH,
    r: 2,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}]
tickets[34] = new Array(11);
tickets[34] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 3,
    h: 300,
    w: 100,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 1,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.orangeH,
    r: 2,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.blackH,
    r: 4,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.pinkPeorpleW,
    r: 5,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.greenH,
    r: 5,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 5,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.blueW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}]
tickets[35] = new Array(12);
tickets[35] = [{
    car: cars.redW,
    r: 3,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucW,
    r: 1,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.orangeH,
    r: 2,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueW,
    r: 2,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.greenW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleH,
    r: 4,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.yellowH,
    r: 5,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.greenTrucW,
    r: 4,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.blackW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}]
tickets[36] = new Array(13);
tickets[36] = [{
    car: cars.redW,
    r: 3,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleW,
    r: 2,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 2,
    c: 5,
    h: 300,
    w: 100,
}, {
    car: cars.blueTrucH,
    r: 3,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.greenTrucW,
    r: 4,
    c: 2,
    h: 100,
    w: 300,
}, {
    car: cars.peorpleH,
    r: 5,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.blackW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.turkizW,
    r: 6,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueW,
    r: 1,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}]
tickets[37] = new Array(11);
tickets[37] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.orangeW,
    r: 2,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.lightBlueH,
    r: 2,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 3,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.greenH,
    r: 5,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.yellowW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.blackW,
    r: 5,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.blueTrucW,
    r: 6,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.greenTrucH,
    r: 3,
    c: 6,
    h: 300,
    w: 100,
}]
tickets[38] = new Array(12);
tickets[38] = [{
    car: cars.redW,
    r: 3,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenYellowH,
    r: 1,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.yellowTrucW,
    r: 1,
    c: 4,
    h: 100,
    w: 300,
}, {
    car: cars.orangeH,
    r: 2,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.lightBlueH,
    r: 3,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.peorpleW,
    r: 4,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.pinkPeorpleW,
    r: 4,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.greenH,
    r: 5,
    c: 1,
    h: 200,
    w: 100,
}, {
    car: cars.blackH,
    r: 5,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.whiteW,
    r: 6,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.yellowW,
    r: 5,
    c: 3,
    h: 100,
    w: 200,
}, {
    car: cars.greenTrucH,
    r: 3,
    c: 6,
    h: 300,
    w: 100,
}]
tickets[39] = new Array(13);
tickets[39] = [{
    car: cars.redW,
    r: 3,
    c: 4,
    h: 100,
    w: 200,
}, {
    car: cars.yellowTrucH,
    r: 1,
    c: 1,
    h: 300,
    w: 100,
}, {
    car: cars.greenYellowW,
    r: 1,
    c: 2,
    h: 100,
    w: 200,
}, {
    car: cars.lightBlueH,
    r: 2,
    c: 2,
    h: 200,
    w: 100,
}, {
    car: cars.pinkPeorpleH,
    r: 2,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.blueTrucW,
    r: 4,
    c: 1,
    h: 100,
    w: 300,
}, {
    car: cars.greenH,
    r: 5,
    c: 3,
    h: 200,
    w: 100,
}, {
    car: cars.whiteW,
    r: 6,
    c: 1,
    h: 100,
    w: 200,
}, {
    car: cars.orangeH,
    r: 1,
    c: 5,
    h: 200,
    w: 100,
}, {
    car: cars.grayTrucH,
    r: 2,
    c: 6,
    h: 300,
    w: 100,
}, {
    car: cars.peorpleH,
    r: 4,
    c: 4,
    h: 200,
    w: 100,
}, {
    car: cars.blackW,
    r: 5,
    c: 5,
    h: 100,
    w: 200,
}, {
    car: cars.yellowW,
    r: 6,
    c: 4,
    h: 100,
    w: 200,
}]
//#endregion
//#endregion
//#region 
//מערך לוח המשחק הנוכחי- משתנה כל פעם לכרטיס אחר

// deepCopyוכל המערך המועתק נמצא ב-
function DeepCopy(ticketIndex) {
    deepCopy = [];
    let nowTick = tickets[ticketIndex];
    for (let i = 0; i < nowTick.length; i++) {
        let object = {
            car: nowTick[i].car,
            r: nowTick[i].r,
            c: nowTick[i].c,
            h: nowTick[i].h,
            w: nowTick[i].w
        };
        deepCopy[i] = object;
    }
}


function copyToBoard(index) {
    showBoard = new Array(36);
    DeepCopy(index);
    let ticket = deepCopy;
    for (let i = 0; i < ticket.length; i++) {
        let r = ticket[i].r;
        let c = ticket[i].c;
        let h = ticket[i].h;
        let w = ticket[i].w;
        let place = (r - 1) * 6 + c - 1;
        let step;
        let carOrTruck;
        if (h > w) {
            step = 6;
            carOrTruck = h / 100;
        } else {
            step = 1;
            carOrTruck = w / 100;
        }
        for (let j = 0; j < carOrTruck * step; j += step) {
            showBoard[place + j] = ticket[i];
        }
    }
}
//הפונקציה יוצרת את המכוניות על המסך
function drawOnBoard() {
    for (let i = 0; i < deepCopy.length; i++) {
        let imgCar = document.createElement("img");
        imgCar.src = deepCopy[i].car;
        imgCar.style.height = `${deepCopy[i].h}px`;
        imgCar.style.width = `${deepCopy[i].w}px`;
        imgCar.style.gridColumn = deepCopy[i].c;
        imgCar.style.gridRow = deepCopy[i].r;
        imgCar.style.zIndex = 2;
        board.appendChild(imgCar);
    }
}

function deleteShowBoard() {
    let img = document.querySelector("img");
    while (img !== null) {
        img.remove();
        img = document.querySelector("img");
    }
}

//הפונקציה מקלת מספר כרטיס ומאתחלת את התוכנית בהתאם לכרטיס
function selectionCard(card) {
    seconds = 0;
    minutes = 0;
    let num = (Number)(card.innerHTML);
    nowCard = num;
    deleteShowBoard();
    console.log("num " + card)
    copyToBoard(num - 1);
    drawOnBoard();
    let h2 = document.getElementById("numStage");
    let text = `card: ${num}`;
    h2.innerHTML = `card: ${num}`;
    if (timer === null) {
        timer = setInterval(() => {
            if (minutes < 59)
                updateTimer();
            else
                clearInterval(timer);
        }, 1000);
    }
}

function nextCard() {
    selectionCard(document.getElementById(`card${nowCard+1}`));
    let numStage = document.getElementById("numStage");
    numStage.removeEventListener('click', nextCard);
}
//מראה את הכרטיסים שיש בשלב הנוכחי
function showShlavim(idFirst) {
    let bool;
    switch (idFirst) {
        case 1:
            bool = b1;
            b1 = !b1;
            break;
        case 11:
            bool = b11;
            b11 = !b11;
            break;
        case 21:
            bool = b21;
            b21 = !b21;
            break;
        case 31:
            bool = b31;
            b31 = !b31;
            break;
    }
    if (bool) {
        let divs = [];
        for (let i = idFirst; i < idFirst + 10; i++) {
            let card = document.getElementById(`card${i}`);
            card.style.display = "block";
        }
    } else {
        let divs = [];
        for (let i = idFirst; i < idFirst + 10; i++) {
            let card = document.getElementById(`card${i}`);
            card.style.display = "none";
        }
    }
}

//מקבל את הלחיצה על העכבר
function clickOnBoard(event) {
    let place = event.target;
    if (!isFlick) {
        if (place.tagName.toLowerCase() === 'img') //שיהבהב
        {
            // אם זה המכונית האדומה
            if (place.getAttribute("src") === cars.redW) {
                let colRed, i;
                let isCar = true;
                for (i = 12; i < 16; i++) //המכונית חייבת על פי ההיגיון להיות עד דיב 16
                {
                    if (showBoard[i] !== undefined && showBoard[i].car === place.getAttribute("src")) {
                        break;
                    }
                }
                for (let k = i + 2; k < 18; k++) {
                    if (showBoard[k] !== undefined) {
                        isCar = false;
                    } else {
                    }
                }
                if (isCar) {
                    let h2 = document.getElementById("timer");
                    h2.innerHTML = '00:00'
                    clearInterval(timer);
                    alert("כל הכבוד!!!!!!🥳😇🥳😇🥳😇🥳");
                    addStage();
                    deleteShowBoard();
                    timer = null;
                    console.log(nowCard)
                    let numStage = document.getElementById("numStage");
                    if (nowCard != 39)
                        numStage.innerHTML = "next card";
                    numStage.addEventListener('click', nextCard);
                }
            }
            place.classList.toggle("flickBlock");
            car = place;
            isFlick = !isFlick;
        }
    } else {
        car.classList.toggle("flickBlock");
        if (place.tagName.toLowerCase() === 'div') //שיזוז
        {
            check(car, place); //שול לפונקצית בדיקה האם יכול לזוז את המכונית ואת הדיב שאליו רוצים להגיע
        }
        car = null;
        isFlick = !isFlick;
    }

}
//===========
function removeSubString(a, b) {
    return a.replace(b, "");
}


//הההההההההפוקציההההההההההההההה😍😎💕😃😄
function check(car, div) {
    bool = true;
    let carFromBoard;
    let divId = div.getAttribute("id");
    divId = (Number)(removeSubString(divId, "square")) - 1; //showBoard מקבל מיקום של הדיב במערך 
    let isCar = false; //בודק אם יש מכונית בדרך
    let he = (Number)(car.style.height.replace("px", ""));
    let wi = (Number)(car.style.width.replace("px", ""));
    let wiOrHe = (wi > he);
    let i;
    for (i = 0; i < showBoard.length; i++) {
        if (showBoard[i] !== undefined) {
            if (showBoard[i].car === car.getAttribute("src")) {
                let nearPlace;
                let k, stop;
                isCar = false;
                if (wiOrHe) //המכונית לרוחב
                {
                    //המקום הקרוב
                    if (Math.abs(i - divId) < 6) { //אם הם באותה שורה
                        let isGo = (i < divId); //בודק האם המשתמש ביקש להתקדם עם המכונית או לחזור
                        if (isGo) {
                            nearPlace = (i + (wi) / 100 - 1);
                            k = nearPlace + 1;
                            stop = divId;
                        } else {
                            nearPlace = i;
                            stop = nearPlace - 1;
                            k = divId;
                        }
                        for (; k <= stop; k++) {
                            if (showBoard[k] !== undefined) {
                                isCar = true;
                            }
                        }
                        if (!isCar) //אין מכוניות. הדרך נקיה לנסוע
                        {
                            //פעולת ההעברה
                            travel(car, div, i, true, isGo);
                            //בודקת מהו הID שיותר קרוב לדיב שאליו רוצים להגיע
                        }
                    }
                } else //הזזה לאורך
                {
                    if (i % 6 === divId % 6) { //אם הם באותה טור
                        let isUp = (divId < i);
                        if (isUp) {
                            nearPlace = i;
                            k = divId;
                            stop = nearPlace - 6;
                        } else {
                            nearPlace = i + (he / 100 - 1) * 6;
                            k = nearPlace + 6;
                            stop = divId;
                        }
                        for (; k <= stop; k += 6) {
                            if (showBoard[k] !== undefined) {
                                isCar = true;
                            }
                        }
                        if (!isCar) //אין מכוניות. הדרך נקיה לנסוע
                        {
                            travel(car, div, i, false, isUp);
                            //פעולת ההעברה
                            //בודקת מהו הID שיותר קרוב לדיב שאליו רוצים להגיע
                        }
                    }

                }
                break;
            }
        }
    }
}
//פונקית הנסיעה
// showBoard מקבלת את התמונה הנבחרת, את הריבוע- הדיב הנבחר, את המיקום הראשון של המכונית ב-
//וכן משתנים בוליאנים-1- האם לרוחב 2- האם קדימה
function travel(car, div, mikum, widthOrHeight, forOrBack) {
    let temp = showBoard[mikum];
    let divId = div.getAttribute("id"); //המספר של הדיב
    divId = (Number)(removeSubString(divId, "square"));
    divId--;
    if (widthOrHeight) //לרוחב
    {
        let gridColCar, gridColDiv; //גריד עמודה של המכונית והדיב
        gridColCar = showBoard[mikum].c; //הגריד של המכונית
        gridColDiv = (divId) % 6 + 1; //בדקנו לפי האיידי מהי העמודה
        //בודק האם משאית- מה הרוחב בשביל לדעת כמה לזוז בפור
        let wi = (Number)(car.style.width.replace("px", ""));
        wi = wi / 100;

        //מחיקת המכונית ממקומה
        for (let i = mikum; i < mikum + wi; i++) {
            showBoard[i] = undefined;
        }
        if (forOrBack) //קדימה
        {
            //העברת המכונית למקומה
            temp.c = gridColDiv + 1 - wi;
            for (let i = divId; i > divId - wi; i--) {
                showBoard[i] = temp;
            }
            car.style.gridColumn = `${gridColDiv-wi+1} / span ${gridColDiv-wi+3} `;
        } else //אחורה
        {
            //העברת המכונית למקומה
            temp.c = gridColDiv;
            for (let i = divId; i < divId + wi; i++) {
                showBoard[i] = temp;
            }
            car.style.gridColumn = `${gridColDiv} / span ${gridColDiv+2} `;
        }
    } else //לאורך
    {
        let gridRowCar, gridRowDiv; //גריד שורה של המכונית והדיב
        gridRowDiv = (parseInt)((divId) / 6 + 1); //בדקנו לפי האיידי מהו הטור
        gridRowCar = showBoard[mikum].r; //הגריד של המכונית
        let he = (Number)(car.style.height.replace("px", ""));
        he = he / 100;
        //מחיקת המכונית ממקומה
        for (let i = mikum; i < mikum + he * 6; i += 6) {
            showBoard[i] = undefined;
        }
        if (forOrBack) //למעלה
        {
            temp.r = gridRowDiv;
            for (let i = divId; i < divId + he * 6; i += 6) {
                showBoard[i] = temp;
            }
            car.style.gridRow = `${gridRowDiv} / span ${gridRowDiv+2} `;
        } else //למטה
        {
            temp.r = gridRowDiv - he;
            for (let i = divId; i > divId - he * 6; i -= 6) {
                showBoard[i] = temp;
            }
            car.style.gridRow = `${gridRowDiv-he+1} / span ${gridRowDiv-he+3} `;
        }
    }
}

function flashImage(aleme) {
    aleme.style.opacity = 0;
    setTimeout(() => {
        aleme.style.opacity = 1;
    }, 500);
}
//#endregion
//הפונקציה נקראת כל פעם בעת פתיחת הדף ומוסיפה כלס מתאים לכל כרטיס שהמשתמש ביצע
function setColorsArray() {
    for (let i = 0; i < 10; i++) {
        if (arrTickUser[i] != null) {
            card1 = document.getElementById(`card${i+1}`);
            card1.classList.add("ticketsS1");
        }
    }
    for (let i = 10; i < 20; i++) {
        if (arrTickUser[i] != null) {
            card1 = document.getElementById(`card${i+1}`);
            card1.classList.add("ticketsS2");
        }
    }
    for (let i = 20; i < 30; i++) {
        if (arrTickUser[i] != null) {
            card1 = document.getElementById(`card${i+1}`);
            card1.classList.add("ticketsS3");
        }
    }
    for (let i = 30; i < 40; i++) {
        if (arrTickUser[i] != null) {
            card1 = document.getElementById(`card${i+1}`);
            card1.classList.add("ticketsS4");
        }
    }
}
//הפונקציה נקראת כל פעם שהמשתמש מוציא את המכונית האדומה ומעדכנת את ההצלחה בזכרון וצובעת את הכרטיס בהתאמה
function addStage() {

    let card = nowCard - 1;
    arrTickUser[card] = true;
    localStorage.setItem(`userTickets${nowUser}`, JSON.stringify(arrTickUser));
    card1 = document.getElementById(`card${card+1}`);
    if (card < 10) {
        card1.classList.add("ticketsS1");
    } else {
        if (card < 20) {
            card1.classList.add("ticketsS2");
        } else {
            if (card < 30) {
                card1.classList.add("ticketsS3");
            } else {
                card1.classList.add("ticketsS4");
            }
        }
    }
}

function updateTimer() {
    seconds++;
    if (seconds > 59) {
        seconds = 0;
        minutes++;
    }
    let timerOnBoard = document.getElementById("timer");
    if (seconds < 10) {
        if (minutes < 10) {
            timerOnBoard.innerHTML = `0${minutes}:0${seconds}`;
        } else {
            timerOnBoard.innerHTML = `${minutes}:0${seconds}`;
        }
    } else {
        if (minutes < 10) {
            timerOnBoard.innerHTML = `0${minutes}:${seconds}`;
        } else {
            timerOnBoard.innerHTML = `${minutes}:${seconds}`;
        }
    }
}