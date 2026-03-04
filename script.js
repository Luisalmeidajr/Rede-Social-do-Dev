// Array principal de posts
let posts = [];

// Elementos do DOM
const postInput = document.getElementById("postInput");
const postButton = document.getElementById("postButton");
const feed = document.getElementById("feed");

// Criar post
postButton.addEventListener("click", () => {
    const content = postInput.value.trim();

    if (content === "") {
        alert("O post não pode estar vazio!");
        return;
    }

    const newPost = {
        id: Date.now(),
        content: content,
        likes: 0,
        comments: [],
        date: new Date()
    };

    posts.push(newPost);
    postInput.value = "";

    renderPosts();
});

// Curtir post
function likePost(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        post.likes++;
        renderPosts();
    }
}

// Comentar post
function addComment(id) {
    const commentInput = document.getElementById(`comment-input-${id}`);
    const commentText = commentInput.value.trim();

    if (commentText === "") {
        alert("Comentário vazio!");
        return;
    }

    const post = posts.find(p => p.id === id);
    if (post) {
        post.comments.push(commentText);
        commentInput.value = "";
        renderPosts();
    }
}

// Algoritmo de ordenação
function sortPosts() {
    posts.sort((a, b) => {
        if (b.likes === a.likes) {
            return b.date - a.date; // mais recente primeiro
        }
        return b.likes - a.likes; // mais curtido primeiro
    });
}

// Renderizar feed
function renderPosts() {
    sortPosts();
    feed.innerHTML = "";

    posts.forEach(post => {
        const postElement = document.createElement("div");
        postElement.classList.add("post");

        postElement.innerHTML = `
            <div class="post-info">
                ${post.date.toLocaleString()}
            </div>
            <div>${post.content}</div>
            <div class="post-actions">
                <button onclick="likePost(${post.id})">
                    Curtir (${post.likes})
                </button>
            </div>
            <div class="comments">
                ${post.comments.map(c => `<div class="comment">💬 ${c}</div>`).join("")}
            </div>
            <input type="text" id="comment-input-${post.id}" placeholder="Escreva um comentário">
            <button onclick="addComment(${post.id})">Comentar</button>
        `;

        feed.appendChild(postElement);
    });
}