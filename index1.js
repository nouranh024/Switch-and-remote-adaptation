let acStatus = false;
let fanSpeed = 0;
let acTemp = 16;

function Status() {
    if (acStatus == false) {
        acStatus = true;
    } else if (acStatus == true) {
        acStatus = false;
    }
    console.log("Status is " + acStatus)
}

function Speed() {

    if (fanSpeed < 3 && acStatus == true) {
        fanSpeed = fanSpeed + 1;
    } else if (fanSpeed == 3 && acStatus == true) {
        fanSpeed = 1;
    }

    console.log("Speed is " + fanSpeed);
}

function tempUp() {
    if (acTemp < 29 && acStatus == true) {
        acTemp = acTemp + 1;
        console.log("temp is " + acTemp);
    }
}

function tempDown() {
    if (acTemp > 16 && acStatus == true) {
        acTemp = acTemp - 1;
        console.log("temp is " + acTemp);
    }
}
