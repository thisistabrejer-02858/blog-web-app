const express = require('express');
const app = express();
const PORT = 8080; 
const path=require('path');
const { v4: uuidv4 } = require('uuid');

const methodOverride = require('method-override');

app.use(methodOverride('_method'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

let posts = [
    {
        id:uuidv4(),
        username: 'john_doe',
        title: 'My First Post',
        content: 'Hello, this is my first post!'
    },
    {
        id:uuidv4(),
        username: 'jane_smith',
        title: 'My Second Post',
        content: 'Hello, this is my second post!'   

    },
    {
        id:uuidv4(),
        username: 'alice_wonder',
        title: 'A Day in Wonderland',
        content: 'Today I explored a magical place!'
    }
]; 

app.get('/posts', (req, res)=>{
    res.render("index.ejs", { posts});
}); 

app.get('/posts/new', (req, res)=>{
    res.render("new.ejs");
});

app.post('/posts', (req, res)=>{
    let {username,title,content} = req.body;
    let id = uuidv4();
    posts.push({id,username,title,content});
    console.log(req.body);
    res.redirect('/posts');
}); 

app.get('/posts/:id', (req, res)=>{
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("show.ejs", { post });
});

app.patch('/posts/:id', (req, res)=>{
    let {id} = req.params;
    let newcontent = req.body.content;
    let post = posts.find((p) => p.id === id);
    post.content = newcontent; 
    console.log(post);
    res.redirect('/posts');
});

app.get('/posts/:id/edit', (req, res)=>{
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("edit.ejs", { post });
});

app.delete('/posts/:id', (req, res)=>{
    let {id} = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.redirect('/posts');
});

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});
