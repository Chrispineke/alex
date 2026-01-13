const posts = [
    {
        id: 1,
        title: "My First Blog Post",
        excerpt: "This is my first blog post. Welcome!",
        content: "This is the full content of my first blog post."
    },
    {
        id: 2,
        title: "Why I Love Blogging",
        excerpt: "Blogging helps me share knowledge.",
        content: "Here is why blogging is awesome..."
    }
];

const postsContainer = document.getElementById("posts");

posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `
        <h2>${post.title}</h2>
        <p>${post.excerpt}</p>
        <a href="post.html?id=${post.id}">Read More</a>
    `;
    postsContainer.appendChild(div);
});