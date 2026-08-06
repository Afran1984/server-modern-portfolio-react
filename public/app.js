const ram = document.getElementById("ram");
const cpu = document.getElementById("cpu");
const uptime = document.getElementById("uptime");
const env = document.getElementById("env");
const mongodb = document.getElementById("mongodb");

const requests = document.getElementById("requests");
const serverStatus = document.getElementById("serverStatus");


function formatTime(seconds){

    seconds = Math.floor(seconds);

    let h = Math.floor(seconds / 3600);
    let m = Math.floor((seconds % 3600) / 60);
    let s = seconds % 60;

    return `${h}h ${m}m ${s}s`;
}


async function loadData(){

    try {

        const response = await fetch("/api/system");

        const data = await response.json();


        ram.innerHTML = data.ram + " MB";

        cpu.innerHTML = data.cpu + "%";

        uptime.innerHTML = formatTime(data.uptime);

        env.innerHTML = data.environment;
        mongodb.innerHTML = data.mongodb;


        requests.innerHTML = data.requests;
        if(data.server === "Running"){

            serverStatus.innerHTML = "🟢 Running";

            serverStatus.style.background = "#22c55e";

        }else{

            serverStatus.innerHTML = "🔴 Offline";

            serverStatus.style.background = "#ef4444";

        }


    } catch(error){

        console.log(error);

    }

}


loadData();

setInterval(loadData,1000);