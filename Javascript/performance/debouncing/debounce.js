let timer;

search.addEventListener("input", (e)=>{
    clearTimeout(timer);
    timer = setTimeout(function(){
        makeAPICall(e);
    }, 500);
});

// Scenario	                                  Why debounce fits

// Search suggestions	                      Only the latest settled query matters
// Username or email validation	              Avoid validating every character immediately
// Auto-save	                              Save after the user pauses editing
// Resize recalculation	                      Recalculate once after resizing stops