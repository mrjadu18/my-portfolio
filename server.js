const express = require('express');
const app= express();
const port =1821;

app.use(express.static("public"));
app.set('view engine','ejs')

app.use(express.static('public'))
app.get('/', (req, res) => {
    res.render('home');
});

app.get('/about', (req, res) => {
    res.render('about');
});

app.get('/project', (req, res) => {
    res.render('project');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

app.listen(port,() =>{

    console.log( `server is running`)
})