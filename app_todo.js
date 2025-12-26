const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use("/public", express.static(__dirname + "/public"));

// POSTデータを受け取る設定 (必須)
app.use(express.urlencoded({ extended: true }));

// データ定義 (講義の station2 に相当)
let todos = [
    { title: "レポート課題", content: "Webプログラミング最終課題", deadline: "2024-01-20" },
    { title: "買い物", content: "卵と牛乳を買う", deadline: "2024-01-15" },
    { title: "サークル", content: "ミーティングに参加", deadline: "2024-01-16" }
];

// --- 1. 一覧表示 (GET /todos) ---
app.get("/todos", (req, res) => {
    // データ(todos)を渡して一覧を表示
    res.render('todo_list', { data: todos });
});

// --- 2. 新規登録フォーム (GET /todos/create) ---
app.get("/todos/create", (req, res) => {
    // publicフォルダのHTMLへリダイレクト
    res.redirect('/public/todo_new.html');
});

// --- 3. 新規登録処理 (POST /todos) ---
app.post("/todos", (req, res) => {
    const title = req.body.title;
    const content = req.body.content;
    const deadline = req.body.deadline;

    // 配列に追加 (push)
    todos.push({ title: title, content: content, deadline: deadline });

    // 一覧画面をレンダリング (第10回講義のCreate例に準拠)
    res.render('todo_list', { data: todos });
});

// --- 4. 詳細表示 (GET /todos/:number) ---
// パスパラメータ(:number)を使用
app.get("/todos/:number", (req, res) => {
    const number = req.params.number; // 配列のインデックス
    const detail = todos[number];

    // データが存在するかチェック（安全のため）
    if (!detail) {
        return res.send("データが見つかりません。<a href='/todos'>一覧へ</a>");
    }

    res.render('todo_detail', { number: number, data: detail });
});

// --- 5. 編集フォーム (GET /todos/edit/:number) ---
app.get("/todos/edit/:number", (req, res) => {
    const number = req.params.number;
    const detail = todos[number];
    res.render('todo_edit', { number: number, data: detail });
});

// --- 6. 更新処理 (POST /todos/update/:number) ---
app.post("/todos/update/:number", (req, res) => {
    const number = req.params.number;
    
    // 既存データを上書き
    todos[number].title = req.body.title;
    todos[number].content = req.body.content;
    todos[number].deadline = req.body.deadline;
    
    // リダイレクト (第10回講義のUpdate例に準拠)
    res.redirect('/todos');
});

// --- 7. 削除処理 (GET /todos/delete/:number) ---
app.get("/todos/delete/:number", (req, res) => {
    const number = req.params.number;
    
    // 指定したインデックスから1つ削除 (splice)
    todos.splice(number, 1);
    
    // 一覧へリダイレクト
    res.redirect('/todos');
});

// サーバ起動
app.listen(8080, () => console.log("Server running on port 8080"));