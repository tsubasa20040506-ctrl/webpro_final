"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ==========================================
//  データ定義 (3つのアプリ用)
// ==========================================

// 【アプリ1】ToDoリスト
let todos = [
    { title: "レポート課題", content: "Webプログラミング最終課題", deadline: "2024-01-20" },
    { title: "買い物", content: "卵と牛乳を買う", deadline: "2024-01-15" }
];

// 【アプリ2】書籍管理 (Books)
let books = [
    { title: "坊っちゃん", author: "夏目漱石", price: 500 },
    { title: "走れメロス", author: "太宰治", price: 400 }
];

// 【アプリ3】会員管理 (Members)
let members = [
    { name: "山田太郎", tel: "090-1111-2222", email: "yamada@test.com" },
    { name: "鈴木花子", tel: "080-3333-4444", email: "suzuki@test.com" }
];

// ==========================================
//  トップページ (リンク集)
// ==========================================
app.get("/", (req, res) => {
    // 簡易的なリンク集を表示
    res.send(`
        <h1>Webアプリ課題一覧</h1>
        <ul>
            <li><a href="/todos">アプリ1：ToDoリスト</a></li>
            <li><a href="/books">アプリ2：書籍管理</a></li>
            <li><a href="/members">アプリ3：会員管理</a></li>
        </ul>
    `);
});

// ==========================================
//  【アプリ1】ToDoリストの処理 (実装済み)
// ==========================================
app.get("/todos", (req, res) => res.render("todo_list", { data: todos }));
app.get("/todos/create", (req, res) => res.redirect("/public/todo_new.html"));
app.post("/todos", (req, res) => {
    todos.push({ title: req.body.title, content: req.body.content, deadline: req.body.deadline });
    res.render("todo_list", { data: todos });
});
app.get("/todos/:number", (req, res) => res.render("todo_detail", { number: req.params.number, data: todos[req.params.number] }));
app.get("/todos/edit/:number", (req, res) => res.render("todo_edit", { number: req.params.number, data: todos[req.params.number] }));
app.post("/todos/update/:number", (req, res) => {
    const obj = todos[req.params.number];
    obj.title = req.body.title; obj.content = req.body.content; obj.deadline = req.body.deadline;
    res.redirect("/todos");
});
app.get("/todos/delete/:number", (req, res) => {
    todos.splice(req.params.number, 1);
    res.redirect("/todos");
});

// ==========================================
//  【アプリ2】書籍管理 (Books) の処理
// ==========================================
app.get("/books", (req, res) => res.render("book_list", { data: books }));
app.get("/books/create", (req, res) => res.redirect("/public/book_new.html"));
app.post("/books", (req, res) => {
    books.push({ title: req.body.title, author: req.body.author, price: req.body.price });
    res.render("book_list", { data: books });
});
app.get("/books/:number", (req, res) => res.render("book_detail", { number: req.params.number, data: books[req.params.number] }));
app.get("/books/edit/:number", (req, res) => res.render("book_edit", { number: req.params.number, data: books[req.params.number] }));
app.post("/books/update/:number", (req, res) => {
    const obj = books[req.params.number];
    obj.title = req.body.title; obj.author = req.body.author; obj.price = req.body.price;
    res.redirect("/books");
});
app.get("/books/delete/:number", (req, res) => {
    books.splice(req.params.number, 1);
    res.redirect("/books");
});

// ==========================================
//  【アプリ3】会員管理 (Members) の処理
// ==========================================
app.get("/members", (req, res) => res.render("member_list", { data: members }));
app.get("/members/create", (req, res) => res.redirect("/public/member_new.html"));
app.post("/members", (req, res) => {
    members.push({ name: req.body.name, tel: req.body.tel, email: req.body.email });
    res.render("member_list", { data: members });
});
app.get("/members/:number", (req, res) => res.render("member_detail", { number: req.params.number, data: members[req.params.number] }));
app.get("/members/edit/:number", (req, res) => res.render("member_edit", { number: req.params.number, data: members[req.params.number] }));
app.post("/members/update/:number", (req, res) => {
    const obj = members[req.params.number];
    obj.name = req.body.name; obj.tel = req.body.tel; obj.email = req.body.email;
    res.redirect("/members");
});
app.get("/members/delete/:number", (req, res) => {
    members.splice(req.params.number, 1);
    res.redirect("/members");
});

// サーバ起動
app.listen(8080, () => console.log("Server running on port 8080"));