let profile = document.getElementById("pro");
profile.addEventListener("mouseover", () => {
    profile.style.backgroundColor = "#f3f4f6";
});
profile.addEventListener("mouseout", () => {
    profile.style.backgroundColor = "#ffffff";
});

let lol = document.getElementById("lol");
lol.addEventListener("mouseover", () => {
    lol.style.backgroundColor = "#f3f4f6";
});
lol.addEventListener("mouseout", () => {
    lol.style.backgroundColor = "#ffffff";
});
let button = document.getElementById("view");
button.addEventListener("click", () => {
    window.location.href = "https://tanmaykundu2006.github.io/PRODIGY_WD_02/";
});
let button1 = document.getElementById("toe");
button1.addEventListener("click", () => {
    window.location.href = "https://tanmaykundu2006.github.io/PRODIGY_WD_03/";
});
let button2 = document.getElementById("toe");
button2.addEventListener("mouseover", () => {
    button2.innerText="CLICK TO PLAY TIC-TAC-TOE";
});
button2.addEventListener("mouseout", () => {
    button2.innerText="VIEW PROJECT";
});
let button3 = document.getElementById("view");
button3.addEventListener("mouseover", () => {
    button3.innerText="CLICK TO OPEN THE STOPWATCH";
});
button3.addEventListener("mouseout", () => {
    button3.innerText="VIEW PROJECT";
});
const typingEl = document.getElementById("typing");
const typingText = "Web Development";
let tIndex = 0;
let deleting = false;
function typeLoop(){
    if(!typingEl) return;
    if(!deleting){
        typingEl.textContent = typingText.slice(0, tIndex + 1);
        tIndex++;
        if(tIndex === typingText.length){
            setTimeout(()=>{ deleting = true; }, 800);
        }
    } else {
        typingEl.textContent = typingText.slice(0, tIndex - 1);
        tIndex--;
        if(tIndex === 0){
            deleting = false;
        }
    }
    setTimeout(typeLoop, deleting ? 70 : 110);
}
typeLoop();

const canvas = document.getElementById("particles");
if(canvas){
    const ctx = canvas.getContext("2d");
    let w, h;
    let points = [];
    function resize(){
        w = canvas.parentElement.clientWidth;
        h = 420;
        canvas.width = w;
        canvas.height = h;
    }
    function init(){
        points = [];
        for(let i=0;i<70;i++){
            points.push({
                x: Math.random()*w,
                y: Math.random()*h,
                vx: (Math.random()-0.5)*0.6,
                vy: (Math.random()-0.5)*0.6
            });
        }
    }
    function step(){
        ctx.clearRect(0,0,w,h);
        for(let i=0;i<points.length;i++){
            const p = points[i];
            p.x += p.vx;
            p.y += p.vy;
            if(p.x<0||p.x>w) p.vx*=-1;
            if(p.y<0||p.y>h) p.vy*=-1;
        }
        for(let i=0;i<points.length;i++){
            for(let j=i+1;j<points.length;j++){
                const a = points[i];
                const b = points[j];
                const dx = a.x-b.x;
                const dy = a.y-b.y;
                const d = Math.sqrt(dx*dx+dy*dy);
                if(d<140){
                    const alpha = 1 - d/140;
                    ctx.strokeStyle = `rgba(100,116,139,${alpha})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x,a.y);
                    ctx.lineTo(b.x,b.y);
                    ctx.stroke();
                }
            }
        }
        for(let i=0;i<points.length;i++){
            const p = points[i];
            ctx.fillStyle = "#94a3b8";
            ctx.beginPath();
            ctx.arc(p.x,p.y,2.2,0,Math.PI*2);
            ctx.fill();
        }
        requestAnimationFrame(step);
    }
    window.addEventListener("resize",()=>{ resize(); init(); });
    resize();
    init();
    step();
}

