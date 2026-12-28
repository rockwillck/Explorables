var female = 0;
var total = 0;

var truth = 0;

const canvasClick = document.getElementById("clickGraph")
const ctxClick = canvasClick.getContext("2d")
canvasClick.width = 1024
canvasClick.height = 512

var proportions = []

function updateFemTot() {
    document.getElementById("numFem").innerText = `${female} / ${total} = ${Math.round(female/Math.max(total, 1)*100)}% female`

    proportions.push(canvasClick.height*0.9 - female/total*canvasClick.height*0.8)

    ctxClick.clearRect(0,0, canvasClick.width, canvasClick.height)
    ctxClick.strokeStyle = "gray"
    ctxClick.lineWidth = 6
    ctxClick.beginPath()
    ctxClick.moveTo(0, canvasClick.height*(1-truth/1000))
    ctxClick.lineTo(canvasClick.width, canvasClick.height*(1-truth/1000))
    ctxClick.stroke()

    ctxClick.strokeStyle = "orange"
    ctxClick.beginPath()
    ctxClick.moveTo(0,proportions[1])
    for (let i = 2; i < proportions.length; i++) {
        ctxClick.lineTo(i/(proportions.length - 1)*canvasClick.width, proportions[i]);
    }
    ctxClick.stroke();

}

onload = () => {
    for (let i = 0; i < 50; i++) {
        let row = document.createElement("div");
        row.className = "row";
        document.getElementById("wholePopulation").appendChild(row);
        for (let j = 0; j < 20; j++) {
            let btn = document.createElement("button");
            row.appendChild(btn);
            if (Math.random() < 0.5) {
                btn.style.backgroundColor = "pink";
                truth++
                btn.addEventListener("click", () => {
                    female++;
                    total++;
                    updateFemTot();
                    btn.disabled = true;
                })
            } else {
                btn.addEventListener("click", () => {
                    total++;
                    updateFemTot();
                    btn.disabled = true;
                })
            }
        }
    }

    updateFemTot()

    const populationBase = 8_200_000_000;
    const baseDate = new Date('2025-01-01T00:00:00Z');
    let yearsElapsed = (Date.now() - baseDate.getTime()) / (365.2425 * 24 * 60 * 60 * 1000);
    let populationEstimate = Math.round(populationBase + yearsElapsed * 69_000_000);
    document.getElementById('populationEstimate').textContent = populationEstimate.toLocaleString();
    setInterval(() => {
        let yearsElapsed = (Date.now() - baseDate.getTime()) / (365.2425 * 24 * 60 * 60 * 1000);
        let populationEstimate = Math.round(populationBase + yearsElapsed * 69_000_000);
        document.getElementById('populationEstimate').textContent = populationEstimate.toLocaleString();
    }, 1000)

    let cp = document.getElementById("darts")
    let cpctx = cp.getContext("2d")
    cp.width = 1024
    cp.height = 512
    cpctx.fillStyle = "orange"
    cpctx.fillRect(312, 56, 400, 400)
    cpctx.fillStyle = "black"
    cpctx.fillRect(412, 156, 200, 200)
}

const canvasPixel = document.getElementById("pixelPi")
const ctxPixel = canvasPixel.getContext("2d")
canvasPixel.width = 1024
canvasPixel.height = 512
function renderPixels() {
    ctxPixel.clearRect(0, 0, canvasPixel.width, canvasPixel.height)
    let s = 2/(document.getElementById("pixelDensity").value*2 + 4)
    let c = 0
    for (let x = -2; x < 2; x+=s) {
        for (let y = -1; y < 1; y+= s) {
            ctxPixel.strokeStyle = "orange"
            ctxPixel.lineWidth = 3
            if ((x + s/2)**2 + (y + s/2)**2 <= 1) {
                ctxPixel.strokeRect(x*200 + 512, y*200 + 256, 200*s, 200*s)
                c++
            }
        }
    }

    document.getElementById("pixArea").innerHTML = `π = A<sub>circle</sub> ≈ ${c} * A<sub>pixel</sub> = ${Math.round(c*s**2*10000)/10000}`
}
renderPixels()

const canvasDarts = document.getElementById("darts2")
const ctxDarts = canvasDarts.getContext("2d")
canvasDarts.width = 1024
canvasDarts.height = 512
var thrownDarts = []
function throwDart() {
    ctxDarts.clearRect(0,0,canvasDarts.width, canvasDarts.height)

    ctxDarts.strokeStyle = "black"
    ctxDarts.lineWidth = 3
    ctxDarts.strokeRect(canvasDarts.width/2 - 200, canvasDarts.height/2 - 200, 400, 400)

    ctxDarts.strokeStyle = "orange"
    ctxDarts.arc(canvasDarts.width/2, canvasDarts.height/2, 200, 0, 2*Math.PI)
    ctxDarts.stroke()

    let inDarts = 0
    for (let dart of thrownDarts) {
        ctxDarts.fillStyle = "gray"
        if (dart[0]**2 + dart[1]**2 <= 1) {
            ctxDarts.fillStyle = "orange"
            inDarts++
        }
        ctxDarts.fillRect(dart[0]*200 + canvasDarts.width/2 - 5, dart[1]*200 + canvasDarts.height/2 - 5, 10, 10)
    }

    document.getElementById("pioverfour").innerText = `π/4 = ${Math.round(inDarts/Math.max(thrownDarts.length,1)*1000)/1000}, π = ${Math.round(4*inDarts/Math.max(thrownDarts.length,1)*1000)/1000}`
    thrownDarts.push([Math.random()*2 - 1, Math.random()*2 - 1])
}
throwDart()