// Blogs and reviews, stored in this browser only.
const POSTS_KEY = "somewhere-someday-posts";
let posts = loadList(POSTS_KEY);

// Show what visitors type as plain text, never as HTML.
const escapeHTML = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function renderPosts() {
  $("posts").innerHTML = posts.map((p, i) => `
    <article class="post">
      <strong>${escapeHTML(p.place)}</strong> <span aria-label="${Number(p.rating)} out of 5">${"★".repeat(Number(p.rating))}</span>
      <p>${escapeHTML(p.story)}</p>
      <p><small>By ${escapeHTML(p.author)}, ${escapeHTML(p.date)}</small></p>
      <button type="button" data-post="${i}">Delete</button>
    </article>`).join("") || '<p class="empty">No posts yet. Write the first one.</p>';
}

function savePosts() {
  try {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  } catch {
    // Storage is blocked: posts last until the page is closed.
  }
  renderPosts();
}

$("post-place").innerHTML = destinations.map((p) => `<option>${p.name}</option>`).join("");

$("post-form").addEventListener("submit", (event) => {
  event.preventDefault();
  posts.unshift({
    author: $("author").value.trim(), place: $("post-place").value, rating: $("rating").value,
    story: $("story").value.trim(), date: new Date().toLocaleDateString("en-IN"),
  });
  savePosts();
  event.target.reset();
});

$("posts").addEventListener("click", (event) => {
  const index = event.target.dataset.post;
  if (index !== undefined && confirm("Delete this post?")) {
    posts.splice(Number(index), 1);
    savePosts();
  }
});

renderPosts();
