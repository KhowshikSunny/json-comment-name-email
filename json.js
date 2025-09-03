const loadData = () => {
    fetch("https://jsonplaceholder.typicode.com/comments")
        .then((resp) => resp.json())
        .then((result) => displayPost(result))
}
const displayPost = (posts) => {
    const comments = document.getElementById("comments")
    comments.innerHTML = " ";
    // console.log(comments)
    posts.forEach(post => {
        // console.log(post.email) 

        // "postId": 1,
        // "id": 1,
        // "name": "id labore ex et quam laborum",
        // "email": "Eliseo@gardner.biz",
        // "body": "laudantium enim quasi est quidem magnam voluptate ipsam eos tempora quo necessitatibus dolor quam autem quasi reiciendis et nam sapiente accusantium"

        const div = document.createElement("div")
        div.innerHTML = `<div class="cart">
    
            <h1>${post.id}</h1>
            <h3>${post.name}</h3>
            <h4>${post.email}</h4>
        </div>
    
    
    `
        // console.log(div)
        comments.append(div)

    });
}
