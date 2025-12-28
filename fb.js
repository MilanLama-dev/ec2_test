const GovernmentForces = ["NaVal", "AirForce", "ArmY", "Police"];
let i = 0;
let x = "";
for (; GovernmentForces[i]; ){
    x += GovernmentForces[i];
    i++;
}

console.log(x[0], x[5], x[2], x[16]);