function throttle(fn, limit){
    let isWaiting = false;
    return function(...args){
        if(isWaiting){
            return;
        }
        isWaiting = true;
        setTimeout(() => {
            isWaiting = false;
        }, limit);
        fn(...args);
    }
}

function updateScrollPosition(){
    const position = document.getElementById("position");
    position.textContent = Math.round(window.scrollY);
}

const throttleScroll = throttle(updateScrollPosition, 200);
window.addEventListener("scroll", throttleScroll);

let throttledCount = 0;
function updateScrollPosition(){
    throttledCount++;
    document.getElementById("throttled-counter").textContent = throttledCount;
    document.getElementById("position").textContent = Math.round(window.scrollY);
}
