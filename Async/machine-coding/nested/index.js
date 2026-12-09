let commentInput = document.getElementById("comment-input");
let addCommentBtn = document.getElementById("add-comment-btn");
let commentsContainer = document.querySelector("#comments-container");

addCommentBtn.addEventListener("click", () => {
    
    let comment = commentInput.value.trim();
    console.log(comment);
    
    let commentEle = createComment(comment);
    commentsContainer.appendChild(commentEle);
    commentInput.value = "";
});

commentsContainer.addEventListener("click",(e) =>{
    let ele = e.target;
    if(ele.classList.contains("reply-btn")){
        handleReplyToggle(ele);
    }else if(ele.classList.contains("submit-reply-btn")){
        handleSubmitReply(ele);
    }else if(ele.classList.contains("toggle-btn")){
        handleToggleComments(ele);
    }
})

function handleToggleComments(toggleBtn){
    let comment = toggleBtn.closest(".comment");
    let repliesContainer = comment.querySelector(".replies-container");
    repliesContainer.classList.toggle("collapsed");
}

function handleSubmitReply(submitBtn){
    let comment = submitBtn.closest(".comment");
    let replyInput = comment.querySelector(".reply-input");

    let textArea = replyInput.children[0];
    let reply = textArea.value.trim();
    let repliesContainer = comment.querySelector(".replies-container");
    let replyEle = createComment(reply);
    repliesContainer.appendChild(replyEle);

    //hide my reply-input container
    textArea.value ="";
    replyInput.style.display = "none";


}

function handleReplyToggle(replyBtn){
    let comment = replyBtn.closest(".comment");
    let replyInput = comment.querySelector(".reply-input");

    if(replyInput.style.display == "block"){
        replyInput.style.display = "none";
    }else{
        replyInput.style.display = "block"
    }
}

function createComment(text){
    let comment = document.createElement("div");
    comment.classList.add("comment");

    //adding comment region
    let commentText = document.createElement("p");
    commentText.classList.add("comment-text");
    commentText.textContent = text;

    //adding the action region
    let commentActions = document.createElement("div");
    commentActions.classList.add("comment-actions");

    let replyBtn = document.createElement("button");
    replyBtn.classList.add("reply-btn");
    replyBtn.textContent = "Reply";

    let toggleBtn = document.createElement("button");
    toggleBtn.classList.add("toggle-btn");
    toggleBtn.textContent = "Show/Hide";

    commentActions.appendChild(replyBtn);
    commentActions.appendChild(toggleBtn);

    //adding reply input region

    let replyInput = document.createElement("div");
    replyInput.classList.add("reply-input");

    let replyTextArea = document.createElement("textarea");
    replyTextArea.classList.add("reply-textarea");
    replyTextArea.placeholder = "Write a reply...";

    let submitReplyBtn = document.createElement("button");
    submitReplyBtn.classList.add("submit-reply-btn");
    submitReplyBtn.textContent = "Submit Reply";

    replyInput.appendChild(replyTextArea);
    replyInput.appendChild(submitReplyBtn);

    //adding the replie container for nesting
    let repliesContainer = document.createElement("div");
    repliesContainer.classList.add("replies-container");

    comment.appendChild(commentText);
    comment.appendChild(commentActions);
    comment.appendChild(replyInput);
    comment.appendChild(repliesContainer);

    return comment;
}

