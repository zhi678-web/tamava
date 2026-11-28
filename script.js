const imageInput = document.getElementById("imageInput");
const cameraInput = document.getElementById("cameraInput");
const preview = document.getElementById("preview");
const statusText = document.getElementById("status");

let currentImageUrl = null;

function loadImage(event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    if (currentImageUrl) {
        URL.revokeObjectURL(currentImageUrl);
    }

    currentImageUrl = URL.createObjectURL(file);

    preview.onload = function () {pendingSurvey = null;

document.getElementById("recognitionResult").hidden = true;

document.getElementById("registerAnswer").disabled = true;

document.getElementById("outputCanvas").hidden = true;

document.getElementById("registerStatus").textContent = "";
        preview.hidden = false;
        statusText.textContent = "画像の取り込みに成功しました";
        statusText.style.color = "#16a34a";
    };

    preview.onerror = function () {
        preview.hidden = true;
        statusText.textContent = "画像を読み込めませんでした";
        statusText.style.color = "#dc2626";
    };

    preview.src = currentImageUrl;
}

imageInput.addEventListener("change", loadImage);
cameraInput.addEventListener("change", loadImage);
const questionList = document.getElementById("questionList");
const addQuestionButton = document.getElementById("addQuestion");

function updateQuestionNumbers() {

    const questions = document.querySelectorAll(".question-item");

    questions.forEach((question, index) => {
        question.querySelector("h3").textContent =
            "質問 " + (index + 1);
    });

}

function addQuestion() {

    const question = document.createElement("div");

    question.className = "question-item";

    question.innerHTML = `
        <h3>質問</h3>

        <input type="text"
               class="question-text"
               placeholder="質問を入力してください">

        <div class="rating">
            ○ 5　 ○ 4　 ○ 3　 ○ 2　 ○ 1
        </div>

        <button class="delete-button">削除</button>
    `;

    question.querySelector(".delete-button")
        .addEventListener("click", function () {

            question.remove();
            updateQuestionNumbers();

        });

    questionList.appendChild(question);

    updateQuestionNumbers();

}

addQuestionButton.addEventListener("click", addQuestion);

addQuestion();
const generateSurveyButton =
    document.getElementById("generateSurvey");

const printSurveyButton =
    document.getElementById("printSurvey");

function generateSurvey() {

    const title =
        document.getElementById("surveyTitle").value.trim()
        || "来場者アンケート";

    const questions = Array.from(
        document.querySelectorAll(".question-text")
    ).map(input => input.value.trim());

    const includeComment =
        document.getElementById("includeComment").checked;

    const commentTitle =
        document.getElementById("commentTitle").value.trim();

    if (questions.length === 0 || questions.includes("")) {

        alert("すべての質問を入力してください。");
        return;

    }

    if (questions.length > 8) {

        alert("質問は最大8問までです。");
        return;

    }

    if (title.length > 25 ||
        questions.some(q => q.length > 60) ||
        commentTitle.length > 50) {

        alert("タイトルや質問の文章を短くしてください。");
        return;

    }

    const paper =
        document.getElementById("surveyPaper");

    paper.innerHTML = `
        <div class="marker marker-tl"></div>
        <div class="marker marker-tr"></div>
        <div class="marker marker-bl"></div>
        <div class="marker marker-br"></div>

        <h1 class="paper-title"></h1>

        <p class="paper-description">
            該当する丸を1つ黒く塗りつぶしてください。<br>
            5：非常に良い　4：良い　3：普通
           　2：悪い　1：非常に悪い
        </p>
    `;

    paper.querySelector(".paper-title").textContent = title;

    questions.forEach((question, index) => {

        const row = document.createElement("div");

        row.className = "paper-question";

        row.innerHTML = `
            <p class="paper-question-text"></p>

            <div class="mark-options">

                ${[5, 4, 3, 2, 1].map(number => `
                    <div class="mark-option">
                        <span class="mark-circle"></span>
                        <span>${number}</span>
                    </div>
                `).join("")}

            </div>
        `;

        row.querySelector(".paper-question-text")
            .textContent = `Q${index + 1}. ${question}`;

        paper.appendChild(row);

    });

    if (includeComment) {

        const comment = document.createElement("div");

        comment.className = "comment-area";

        comment.innerHTML = `
            <strong></strong>

            <div class="comment-line"></div>
            <div class="comment-line"></div>
            <div class="comment-line"></div>
        `;

        comment.querySelector("strong").textContent =
            commentTitle || "ご意見・ご感想";

        paper.appendChild(comment);

    }

    document.getElementById("printSection").hidden = false;

    document.getElementById("printSection")
        .scrollIntoView({ behavior: "smooth" });

}

generateSurveyButton.addEventListener(
    "click", generateSurvey
);

printSurveyButton.addEventListener(
    "click", () => window.print()
);
const opencvStatus =
    document.getElementById("opencvStatus");

const analyzeImageButton =
    document.getElementById("analyzeImage");

const outputCanvas =
    document.getElementById("outputCanvas");

let openCVReady = false;

const cvTimer = setInterval(function () {

    if (openCVReady) {
        return;
    }

    if (typeof cv === "undefined") {
        return;
    }

    if (typeof cv.Mat === "function") {

        openCVReady = true;

        clearInterval(cvTimer);

        opencvStatus.textContent =
            "画像認識エンジン：準備完了";

        opencvStatus.style.color = "#16a34a";

        analyzeImageButton.disabled = false;
    }

}, 500);

setTimeout(function () {

    if (!openCVReady) {

        clearInterval(cvTimer);

        opencvStatus.textContent =
            "画像認識エンジンの初期化に失敗しました";

        opencvStatus.style.color = "#dc2626";

    }

}, 60000);
analyzeImageButton.addEventListener("click", function () {

    if (!preview.complete || !preview.naturalWidth) {
        alert("アンケート画像を取り込んでください。");
        return;
    }

    let src = null;
    let gray = null;
    let binary = null;
    let contours = null;
    let hierarchy = null;
    let corrected = null;
    let transform = null;
    let srcPoints = null;
    let dstPoints = null;

    try {

        const imageCanvas = document.createElement("canvas");

const scale = Math.min(
    1,
    1600 / Math.max(
        preview.naturalWidth,
        preview.naturalHeight
    )
);

imageCanvas.width = Math.round(
    preview.naturalWidth * scale
);

imageCanvas.height = Math.round(
    preview.naturalHeight * scale
);

const ctx = imageCanvas.getContext("2d");

ctx.fillStyle = "#ffffff";

ctx.fillRect(
    0,
    0,
    imageCanvas.width,
    imageCanvas.height
);

ctx.drawImage(
    preview,
    0,
    0,
    imageCanvas.width,
    imageCanvas.height
);

src = cv.imread(imageCanvas);

        gray = new cv.Mat();
        binary = new cv.Mat();
        contours = new cv.MatVector();
        hierarchy = new cv.Mat();
        corrected = new cv.Mat();

        // グレースケール変換
        cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);

        // 黒い部分を抽出
        cv.threshold(
            gray,
            binary,
            0,
            255,
            cv.THRESH_BINARY_INV + cv.THRESH_OTSU
        );

       

        const markers = [];
const imageArea = src.rows * src.cols;

const labels = new cv.Mat();
const stats = new cv.Mat();
const centroids = new cv.Mat();

try {

    const count = cv.connectedComponentsWithStats(
        binary,
        labels,
        stats,
        centroids,
        8,
        cv.CV_32S
    );

    for (let i = 1; i < count; i++) {

        const x = stats.intAt(i, 0);
        const y = stats.intAt(i, 1);
        const w = stats.intAt(i, 2);
        const h = stats.intAt(i, 3);
        const area = stats.intAt(i, 4);

        const ratio = w / h;
        const fillRatio = area / (w * h);

        if (w < 4 || h < 4) {
            continue;
        }

        if (area < imageArea * 0.00001 ||
            area > imageArea * 0.03) {
            continue;
        }

        if (ratio < 0.65 || ratio > 1.5) {
            continue;
        }

        if (fillRatio < 0.75) {
            continue;
        }

        markers.push({
            x: centroids.doubleAt(i, 0),
            y: centroids.doubleAt(i, 1),
            rect: {
                x: x,
                y: y,
                width: w,
                height: h
            },
            area: area
        });

    }

    // 面積が大きい候補から選択
    markers.sort((a, b) => b.area - a.area);

    markers.splice(4);

    console.log("検出したマーカー", markers);

} finally {

    labels.delete();
    stats.delete();
    centroids.delete();

}
        if (markers.length < 4) {

           throw new Error(
    "マーカー検出数：" + markers.length +
    "個（必要数：4個）"
);

        }

        // 各方向のマーカーを選ぶ
        const tl = markers.reduce((a, b) =>
            a.x + a.y < b.x + b.y ? a : b
        );

        const tr = markers.reduce((a, b) =>
            a.x - a.y > b.x - b.y ? a : b
        );

        const bl = markers.reduce((a, b) =>
            a.y - a.x > b.y - b.x ? a : b
        );

        const br = markers.reduce((a, b) =>
            a.x + a.y > b.x + b.y ? a : b
        );

        const corners = [tl, tr, br, bl];

        if (new Set(corners).size !== 4) {
            throw new Error(
                "四隅を正しく識別できませんでした。"
            );
        }

        // A4用紙の画像サイズ
        const width = 1050;
        const height = 1485;

        // マーカー中心は用紙の端から11.5mm
        const margin = 57.5;

        srcPoints = cv.matFromArray(
            4, 1, cv.CV_32FC2,
            [
                tl.x, tl.y,
                tr.x, tr.y,
                br.x, br.y,
                bl.x, bl.y
            ]
        );

        dstPoints = cv.matFromArray(
            4, 1, cv.CV_32FC2,
            [
                margin, margin,
                width - margin, margin,
                width - margin, height - margin,
                margin, height - margin
            ]
        );

        // 遠近補正
        transform = cv.getPerspectiveTransform(
            srcPoints,
            dstPoints
        );

       cv.warpPerspective(
    src,
    corrected,
    transform,
    new cv.Size(width, height),
    cv.INTER_LINEAR,
    cv.BORDER_CONSTANT,
    new cv.Scalar(255, 255, 255, 255)
);

recognizeAnswers(corrected);

// 補正後のマーカー位置に緑枠を表示

        // 補正後のマーカー位置に緑枠を表示recognizeAnswers(corrected);
        const positions = [
            [margin, margin],
            [width - margin, margin],
            [width - margin, height - margin],
            [margin, height - margin]
        ];

        positions.forEach(([x, y]) => {

            cv.rectangle(
                corrected,
                new cv.Point(
                    Math.round(x - 20),
                    Math.round(y - 20)
                ),
                new cv.Point(
                    Math.round(x + 20),
                    Math.round(y + 20)
                ),
                new cv.Scalar(0, 255, 0, 255),
                3
            );

        });

        // 補正画像を表示
        outputCanvas.hidden = false;

        cv.imshow("outputCanvas", corrected);

        statusText.textContent =
            "四隅のマーカー検出・画像補正に成功しました";

        statusText.style.color = "#16a34a";

    } catch (error) {

        outputCanvas.hidden = true;

        statusText.textContent =
            error.message || "画像解析に失敗しました";

        statusText.style.color = "#dc2626";

        console.error(error);

    } finally {

        if (src) src.delete();
        if (gray) gray.delete();
        if (binary) binary.delete();
        if (contours) contours.delete();
        if (hierarchy) hierarchy.delete();
        if (corrected) corrected.delete();
        if (transform) transform.delete();
        if (srcPoints) srcPoints.delete();
        if (dstPoints) dstPoints.delete();

    }

});
function recognizeAnswers(corrected) {

    const paper = document.getElementById("surveyPaper");
    const questions = paper.querySelectorAll(".paper-question");

    const result = document.getElementById("recognitionResult");
    const answerList = document.getElementById("answerList");

    result.hidden = true;
    answerList.innerHTML = "";

    if (questions.length === 0) {
        alert("先に読み取り対象のアンケート用紙を生成してください。");
        return;
    }

    const grayImage = new cv.Mat();

    try {

        cv.cvtColor(
            corrected,
            grayImage,
            cv.COLOR_RGBA2GRAY
        );

        const paperRect = paper.getBoundingClientRect();

        if (paperRect.width === 0 || paperRect.height === 0) {
            throw new Error("アンケート用紙を表示してください。");
        }

        questions.forEach((question, index) => {

            const circles = question.querySelectorAll(".mark-circle");

            const scores = [];

            circles.forEach(circle => {

                const rect = circle.getBoundingClientRect();

                const centerX = Math.round(
                    (rect.left + rect.width / 2 - paperRect.left)
                    / paperRect.width * corrected.cols
                );

                const centerY = Math.round(
                    (rect.top + rect.height / 2 - paperRect.top)
                    / paperRect.height * corrected.rows
                );

                const radius = 8;

                let blackPixels = 0;
                let totalPixels = 0;

                for (let y = -radius; y <= radius; y++) {

                    for (let x = -radius; x <= radius; x++) {

                        if (x * x + y * y > radius * radius) {
                            continue;
                        }

                        const px = centerX + x;
                        const py = centerY + y;

                        if (
                            px < 0 ||
                            py < 0 ||
                            px >= grayImage.cols ||
                            py >= grayImage.rows
                        ) {
                            continue;
                        }

                        const brightness =
                            grayImage.ucharAt(py, px);

                        totalPixels++;

                        if (brightness < 150) {
                            blackPixels++;
                        }

                    }

                }

                scores.push(
                    totalPixels > 0
                        ? blackPixels / totalPixels
                        : 0
                );

            });

            const selected = [];

            scores.forEach((score, optionIndex) => {

                if (score > 0.45) {
                    selected.push(5 - optionIndex);
                }

            });

            let answer;
            let message;

            if (selected.length === 0) {

                answer = "blank";
                message = "未回答";

            } else if (selected.length > 1) {

                answer = "multiple";
                message = "複数回答";

            } else {

                answer = String(selected[0]);
                message = "正常";

            }

            const row = document.createElement("div");

            row.className = "answer-row";

            row.innerHTML = `
                <div>
                    <strong>Q${index + 1}</strong>
                    <span class="answer-message"></span>
                </div>

                <select class="answer-select">
                    <option value="5">5</option>
                    <option value="4">4</option>
                    <option value="3">3</option>
                    <option value="2">2</option>
                    <option value="1">1</option>
                    <option value="blank">未回答</option>
                    <option value="multiple">複数回答</option>
                </select>
            `;

            row.querySelector(".answer-select").value = answer;

            const messageElement =
                row.querySelector(".answer-message");

            messageElement.textContent = "　" + message;

            messageElement.className =
                selected.length === 1
                    ? "answer-success"
                    : "answer-warning";

            row.querySelector(".answer-select")
                .addEventListener("change", function () {

                    messageElement.textContent = "　手動修正";
                    messageElement.className = "answer-warning";

                });

            answerList.appendChild(row);

            console.log(
                "Q" + (index + 1),
                "黒色割合:",
                scores,
                "回答:",
                answer
            );

        });

        result.hidden = false;document.getElementById("registerAnswer").disabled = false;

document.getElementById("registerStatus").textContent = "";

pendingSurvey = getSurveyInfo();

    } finally {

        grayImage.delete();

    }

}
// =================================
// 回答登録・自動集計システム
// =================================

const registerButton =
    document.getElementById("registerAnswer");

const registerStatus =
    document.getElementById("registerStatus");

const summaryResults =
    document.getElementById("summaryResults");

const answerHistory =
    document.getElementById("answerHistory");

const resetAnswersButton =
    document.getElementById("resetAnswers");

let pendingSurvey = null;

let savedSurvey = null;

let registeredAnswers = [];


// アンケート情報の取得

function getSurveyInfo() {

    const paper = document.getElementById("surveyPaper");

    return {
        title: paper.querySelector(".paper-title")
            ?.textContent || "",

        questions: Array.from(
            paper.querySelectorAll(".paper-question-text")
        ).map(element => element.textContent)
    };

}


// 保存済みデータを読み込む

try {

    const savedData = JSON.parse(
        localStorage.getItem("smartSurveyData") || "null"
    );

    if (savedData) {

        savedSurvey = savedData.survey;

        registeredAnswers = savedData.answers || [];

    }

} catch (error) {

    console.error("保存データの読み込みに失敗", error);

}


// データの保存

function saveAnswers() {

    try {

        const event = events.find(
            item => item.id === activeEventId
        );

        if (!event) {
            throw new Error("イベントが選択されていません");
        }

        const previousSurvey = event.survey;
        const previousAnswers = event.answers;

        event.survey = savedSurvey;

        event.answers = JSON.parse(
            JSON.stringify(registeredAnswers)
        );

        try {

            persistEvents();

        } catch (error) {

            event.survey = previousSurvey;
            event.answers = previousAnswers;

            throw error;

        }

        return true;

    } catch (error) {

        console.error(error);

        alert("回答データの保存に失敗しました。");

        return false;

    }

}

    

        




// 回答を登録

registerButton.addEventListener("click", function () {

    if (!pendingSurvey || pendingSurvey.questions.length === 0) {

        alert("先にアンケートを解析してください。");

        return;

    }

    const currentSurvey = getSurveyInfo();

    if (
        JSON.stringify(currentSurvey) !==
        JSON.stringify(pendingSurvey)
    ) {

        alert("用紙が変更されています。再度解析してください。");

        return;

    }

    const selects = document.querySelectorAll(
        "#answerList .answer-select"
    );

    const answers = Array.from(selects).map(
        select => select.value
    );

    if (answers.length !== pendingSurvey.questions.length) {

        alert("質問数と回答数が一致していません。");

        return;

    }

    // 異なるアンケートの混在を防止

    if (
        savedSurvey &&
        JSON.stringify(savedSurvey) !==
        JSON.stringify(pendingSurvey)
    ) {

        alert(
            "現在集計中のアンケートと内容が異なります。" +
            "同じアンケート用紙を生成してください。"
        );

        return;

    }

    if (answers.includes("multiple")) {

        if (!confirm("複数回答があります。登録しますか？")) {

            return;

        }

    }

    const previousSurvey = savedSurvey;

    savedSurvey = pendingSurvey;

    registeredAnswers.push({

        date: new Date().toLocaleString("ja-JP"),

        answers: answers

    });

    if (!saveAnswers()) {

        registeredAnswers.pop();

        savedSurvey = previousSurvey;

        return;

    }

    updateSummary();

    updateHistory();

    registerStatus.textContent =
        "回答を登録しました！";

    registerButton.disabled = true;

    pendingSurvey = null;

});


// 自動集計

function updateSummary() {

    document.getElementById("count").textContent =
        registeredAnswers.length;

    summaryResults.innerHTML = "";

    if (registeredAnswers.length === 0 || !savedSurvey) {

        summaryResults.textContent =
            "まだ回答データがありません。";

        return;

    }

    savedSurvey.questions.forEach((question, index) => {

        const counts = {

            "5": 0,
            "4": 0,
            "3": 0,
            "2": 0,
            "1": 0,
            "blank": 0,
            "multiple": 0

        };

        registeredAnswers.forEach(record => {

            const answer = record.answers[index];

            if (Object.hasOwn(counts, answer)) {

                counts[answer]++;

            }

        });

        let totalScore = 0;

        let validCount = 0;

        for (let score = 1; score <= 5; score++) {

            totalScore += score * counts[score];

            validCount += counts[score];

        }

        const average = validCount > 0
            ? (totalScore / validCount).toFixed(2)
            : "―";

        const card = document.createElement("div");

        card.className = "summary-card";

        const heading = document.createElement("h3");

        heading.className = "summary-question";

        heading.textContent = question;

        card.appendChild(heading);

        const averageElement = document.createElement("div");

        averageElement.className = "average-score";

        averageElement.textContent = "平均評価：" + average;

        card.appendChild(averageElement);

        const validInfo = document.createElement("p");

        validInfo.textContent =
            "有効回答：" + validCount + "件";

        card.appendChild(validInfo);

        for (let score = 5; score >= 1; score--) {

            const percentage =
                counts[score] /
                registeredAnswers.length * 100;

            const row = document.createElement("div");

            row.className = "bar-row";

            row.innerHTML = `
                <strong>${score}</strong>

                <div class="bar-background">

                    <div class="bar-fill"
                         style="width:${percentage}%">
                    </div>

                </div>

                <span>
                    ${counts[score]}人
                    (${percentage.toFixed(1)}%)
                </span>
            `;

            card.appendChild(row);

        }

        const other = document.createElement("p");

        other.textContent =
            "未回答：" + counts.blank + "件　" +
            "複数回答：" + counts.multiple + "件";

        card.appendChild(other);

        summaryResults.appendChild(card);

    });

}


// 登録履歴の表示

function updateHistory() {

    answerHistory.innerHTML = "";

    if (registeredAnswers.length === 0) {

        answerHistory.textContent = "登録履歴はありません。";

        return;

    }

    registeredAnswers.forEach((record, index) => {

        const row = document.createElement("div");

        row.className = "history-row";

        const info = document.createElement("div");

        const answersText = record.answers.map(answer => {

            if (answer === "blank") return "未回答";

            if (answer === "multiple") return "複数回答";

            return answer;

        }).join(" / ");

        info.textContent =
            "No." + (index + 1) + "　" +
            record.date + "　" +
            answersText;

        row.appendChild(info);if (record.updatedAt) {

    const editedLabel = document.createElement("div");

    editedLabel.className = "edited-label";

    editedLabel.textContent =
        "最終編集：" + record.updatedAt;

    info.appendChild(editedLabel);

}

        const deleteButton =
            document.createElement("button");

        deleteButton.className = "delete-button";

        deleteButton.textContent = "削除";

        deleteButton.addEventListener("click", function () {

            if (!confirm("この回答を削除しますか？")) {

                return;

            }

            const previousSurvey = savedSurvey;

            const removed = registeredAnswers.splice(index, 1);

            if (registeredAnswers.length === 0) {

                savedSurvey = null;

            }

            if (!saveAnswers()) {

                registeredAnswers.splice(index, 0, removed[0]);

                savedSurvey = previousSurvey;

                return;

            }

            updateSummary();

            updateHistory();

        });

        row.appendChild(deleteButton);const editButton = document.createElement("button");

editButton.className = "edit-history-button";

editButton.textContent = "編集";

editButton.addEventListener("click", function () {

    openEditDialog(index);

});

row.appendChild(editButton);

        answerHistory.appendChild(row);

    });

}


// 全回答の削除

resetAnswersButton.addEventListener("click", function () {

    if (!confirm("本当にすべての回答を削除しますか？")) {

        return;

    }

    const previousAnswers = registeredAnswers;

    const previousSurvey = savedSurvey;

    registeredAnswers = [];

    savedSurvey = null;

    if (!saveAnswers()) {

        registeredAnswers = previousAnswers;

        savedSurvey = previousSurvey;

        return;

    }

    updateSummary();

    updateHistory();

});


// 起動時に集計結果を表示

registerButton.disabled = true;

updateSummary();

updateHistory();
// =================================
// CSV出力機能
// =================================

function escapeCSV(value) {

    let text = String(value ?? "");

    // Excelで数式として実行されることを防止
    if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';

}


// CSVファイルの作成

function downloadCSV(rows, filename) {

    const csv = rows.map(row =>

        row.map(escapeCSV).join(",")

    ).join("\r\n");

    const blob = new Blob(

        ["\uFEFF", csv],

        { type: "text/csv;charset=utf-8;" }

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = filename;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

}


// ファイル名の作成

function createCSVFilename(type) {

    const title = savedSurvey.title || "アンケート";

    const safeTitle = title.replace(/[\\/:*?"<>|]/g, "_");

    const date = new Date();

    const dateText =
        date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0");

    return safeTitle + "_" + type + "_" + dateText + ".csv";

}


// 回答の表示形式

function formatAnswer(answer) {

    if (answer === "blank") {
        return "未回答";
    }

    if (answer === "multiple") {
        return "複数回答";
    }

    return answer;

}


// 回答データの出力

document.getElementById("exportRaw")
    .addEventListener("click", function () {

        if (!savedSurvey || registeredAnswers.length === 0) {

            alert("出力できる回答データがありません。");

            return;

        }

        const rows = [];

        rows.push([

            "回答番号",
            "登録日時",
            ...savedSurvey.questions

        ]);

        registeredAnswers.forEach((record, index) => {

            rows.push([

                index + 1,

                record.date,

                ...record.answers.map(formatAnswer)

            ]);

        });

        downloadCSV(

            rows,

            createCSVFilename("回答データ")

        );

    });


// 集計結果の出力

document.getElementById("exportSummary")
    .addEventListener("click", function () {

        if (!savedSurvey || registeredAnswers.length === 0) {

            alert("出力できる集計データがありません。");

            return;

        }

        const rows = [];

        rows.push([

            "質問",
            "総回答数",
            "有効回答数",
            "平均評価",

            "評価5 人数",
            "評価4 人数",
            "評価3 人数",
            "評価2 人数",
            "評価1 人数",

            "評価5 割合",
            "評価4 割合",
            "評価3 割合",
            "評価2 割合",
            "評価1 割合",

            "未回答数",
            "複数回答数"

        ]);

        savedSurvey.questions.forEach((question, index) => {

            const counts = {

                "5": 0,
                "4": 0,
                "3": 0,
                "2": 0,
                "1": 0,
                "blank": 0,
                "multiple": 0

            };

            registeredAnswers.forEach(record => {

                const answer = record.answers[index];

                if (Object.hasOwn(counts, answer)) {

                    counts[answer]++;

                }

            });

            let validCount = 0;
            let totalScore = 0;

            for (let score = 1; score <= 5; score++) {

                validCount += counts[score];

                totalScore += score * counts[score];

            }

            const average = validCount > 0

                ? (totalScore / validCount).toFixed(2)

                : "";

            const total = registeredAnswers.length;

            function percentage(score) {

                return (

                    counts[score] / total * 100

                ).toFixed(2) + "%";

            }

            rows.push([

                question,

                total,

                validCount,

                average,

                counts["5"],
                counts["4"],
                counts["3"],
                counts["2"],
                counts["1"],

                percentage("5"),
                percentage("4"),
                percentage("3"),
                percentage("2"),
                percentage("1"),

                counts.blank,

                counts.multiple

            ]);

        });

        downloadCSV(

            rows,

            createCSVFilename("集計結果")

        );

    });
    // =================================
// アンケート保存・復元システム
// =================================

const templateList =
    document.getElementById("savedSurveyList");

const templateStatus =
    document.getElementById("templateStatus");

const TEMPLATE_KEY = "smartSurveyTemplates";
const DRAFT_KEY = "smartSurveyDraft";

let surveyTemplates = [];
let activeTemplateId = null;


// 保存データの読み込み

try {

    const data = JSON.parse(
        localStorage.getItem(TEMPLATE_KEY) || "[]"
    );

    surveyTemplates = Array.isArray(data) ? data : [];

} catch (error) {

    console.error(error);

}


// ステータス表示

function showTemplateStatus(message, error = false) {

    templateStatus.textContent = message;

    templateStatus.classList.toggle("error", error);

}


// 現在入力している内容を取得

function getTemplateData() {

    return {

        title: document.getElementById("surveyTitle").value,

        questions: Array.from(
            document.querySelectorAll(".question-text")
        ).map(input => input.value),

        includeComment:
            document.getElementById("includeComment").checked,

        commentTitle:
            document.getElementById("commentTitle").value

    };

}


// 保存済み一覧を更新

function updateTemplateList() {

    templateList.innerHTML = "";

    const defaultOption = document.createElement("option");

    defaultOption.value = "";
    defaultOption.textContent = "アンケートを選択";

    templateList.appendChild(defaultOption);

    surveyTemplates.forEach(template => {

        const option = document.createElement("option");

        option.value = template.id;

        option.textContent =
            template.title + " ｜ " + template.updatedAt;

        templateList.appendChild(option);

    });

    templateList.value = activeTemplateId || "";

}


// 保存済みデータを書き込む

function persistTemplates() {

    localStorage.setItem(
        TEMPLATE_KEY,
        JSON.stringify(surveyTemplates)
    );

}


// 入力途中の内容を保存

function saveDraft() {

    try {

        localStorage.setItem(
            DRAFT_KEY,
            JSON.stringify({
                ...getTemplateData(),
                activeId: activeTemplateId
            })
        );

    } catch (error) {

        showTemplateStatus(
            "入力途中の内容を保存できませんでした。",
            true
        );

    }

}


// 古い読み取り結果を無効化

function invalidateRecognition() {

    pendingSurvey = null;

    document.getElementById(
        "recognitionResult"
    ).hidden = true;

    document.getElementById(
        "registerAnswer"
    ).disabled = true;

    document.getElementById(
        "registerStatus"
    ).textContent = "";

    document.getElementById(
        "outputCanvas"
    ).hidden = true;

    document.getElementById(
        "printSection"
    ).hidden = true;

    document.getElementById(
        "surveyPaper"
    ).innerHTML = "";

}


// 保存内容を画面に反映

function applyTemplate(data) {

    invalidateRecognition();

    document.getElementById("surveyTitle").value =
        data.title || "";

    document.getElementById("includeComment").checked =
        data.includeComment !== false;

    document.getElementById("commentTitle").value =
        data.commentTitle || "ご意見・ご感想をお聞かせください。";

    questionList.innerHTML = "";

    const questions =
        Array.isArray(data.questions) && data.questions.length
            ? data.questions
            : [""];

    questions.forEach(text => {

        addQuestion();

        const inputs =
            document.querySelectorAll(".question-text");

        inputs[inputs.length - 1].value = text;

    });

    updateQuestionNumbers();

}


// アンケートを保存

document.getElementById("saveTemplate")
    .addEventListener("click", function () {

        const data = getTemplateData();

        data.title = data.title.trim();

        data.questions = data.questions.map(
            question => question.trim()
        );

        if (!data.title) {

            alert("アンケートのタイトルを入力してください。");

            return;

        }

        if (
            data.questions.length === 0 ||
            data.questions.includes("")
        ) {

            alert("すべての質問を入力してください。");

            return;

        }

        if (data.questions.length > 8) {

            alert("質問は最大8問までです。");

            return;

        }

        const previousTemplates = [...surveyTemplates];
        const previousId = activeTemplateId;

        const existingIndex = surveyTemplates.findIndex(
            template => template.id === activeTemplateId
        );

        const template = {

            ...data,

            id: existingIndex >= 0
                ? activeTemplateId
                : Date.now().toString(36) +
                  Math.random().toString(36).slice(2),

            updatedAt: new Date().toLocaleString("ja-JP")

        };

        if (existingIndex >= 0) {

            if (!confirm("保存済みアンケートを上書きしますか？")) {
                return;
            }

            surveyTemplates[existingIndex] = template;

        } else {

            surveyTemplates.push(template);

        }

        activeTemplateId = template.id;

        try {

            persistTemplates();

        } catch (error) {

            surveyTemplates = previousTemplates;
            activeTemplateId = previousId;

            showTemplateStatus("保存に失敗しました。", true);

            return;

        }

        updateTemplateList();

        saveDraft();

        showTemplateStatus("アンケートを保存しました！");

    });


// アンケートを呼び出す

document.getElementById("loadTemplate")
    .addEventListener("click", function () {

        const template = surveyTemplates.find(
            item => item.id === templateList.value
        );

        if (!template) {

            alert("アンケートを選択してください。");

            return;

        }

        if (!confirm("現在の入力内容を切り替えますか？")) {
            return;
        }

        activeTemplateId = template.id;

        applyTemplate(template);

        saveDraft();

        updateTemplateList();

        showTemplateStatus("アンケートを呼び出しました！");

    });


// 新規作成

document.getElementById("newTemplate")
    .addEventListener("click", function () {

        if (!confirm("新しいアンケートを作成しますか？")) {

            return;

        }

        activeTemplateId = null;

        applyTemplate({

            title: "",
            questions: [""],
            includeComment: true,
            commentTitle: "ご意見・ご感想をお聞かせください。"

        });

        updateTemplateList();

        saveDraft();

        showTemplateStatus("新規アンケートを作成しました。");

    });


// 保存済みアンケートを削除

document.getElementById("deleteTemplate")
    .addEventListener("click", function () {

        const id = templateList.value;

        if (!id) {

            alert("削除するアンケートを選択してください。");

            return;

        }

        if (!confirm("このアンケート用紙を削除しますか？")) {

            return;

        }

        const previousTemplates = surveyTemplates;

        surveyTemplates = surveyTemplates.filter(
            template => template.id !== id
        );

        try {

            persistTemplates();

        } catch (error) {

            surveyTemplates = previousTemplates;

            showTemplateStatus("削除に失敗しました。", true);

            return;

        }

        if (activeTemplateId === id) {

            activeTemplateId = null;

        }

        updateTemplateList();

        saveDraft();

        showTemplateStatus("アンケートを削除しました。");

    });


// 入力内容の自動保存

document.addEventListener("input", function (event) {

    if (
        event.target.matches(
            "#surveyTitle, .question-text, #commentTitle"
        )
    ) {

        invalidateRecognition();

        saveDraft();

    }

});


document.getElementById("includeComment")
    .addEventListener("change", function () {

        invalidateRecognition();

        saveDraft();

    });


// 質問の追加・削除を自動保存

const questionObserver = new MutationObserver(function () {

    invalidateRecognition();

    saveDraft();

});


// 起動時に入力途中の内容を復元

try {

    const draft = JSON.parse(
        localStorage.getItem(DRAFT_KEY) || "null"
    );

    if (draft) {

        activeTemplateId = surveyTemplates.some(
            template => template.id === draft.activeId
        ) ? draft.activeId : null;

        applyTemplate(draft);

    }

} catch (error) {

    console.error(error);

}


questionObserver.observe(questionList, {
    childList: true
});

updateTemplateList();
// =================================
// 複数イベント管理システム
// =================================

const EVENT_KEY = "smartSurveyEvents";

const eventSelect =
    document.getElementById("eventSelect");

const eventNameInput =
    document.getElementById("eventName");

const eventStatus =
    document.getElementById("eventStatus");

let events = [];

let activeEventId = null;


// イベントIDの生成

function createEventId() {

    return Date.now().toString(36) +
        Math.random().toString(36).slice(2);

}


// 保存処理

function persistEvents() {

    localStorage.setItem(
        EVENT_KEY,
        JSON.stringify({
            events: events,
            activeEventId: activeEventId
        })
    );

}


// 保存済みイベントの読み込み

try {

    const data = JSON.parse(
        localStorage.getItem(EVENT_KEY) || "null"
    );

    if (data && Array.isArray(data.events)) {

        events = data.events;

        activeEventId = data.activeEventId;

    }

} catch (error) {

    console.error(error);

}


// 既存データの引き継ぎ

if (events.length === 0) {

    const firstEvent = {

        id: createEventId(),

        name: savedSurvey?.title || "最初のイベント",

        survey: savedSurvey,

        answers: JSON.parse(
            JSON.stringify(registeredAnswers)
        ),

        createdAt: new Date().toLocaleString("ja-JP")

    };

    events.push(firstEvent);

    activeEventId = firstEvent.id;

    try {

        persistEvents();

    } catch (error) {

        console.error(error);

        eventStatus.textContent =
            "既存データの保存に失敗しました。";

    }

}


// イベント一覧を更新

function updateEventList() {

    eventSelect.innerHTML = "";

    events.forEach(event => {

        const option = document.createElement("option");

        option.value = event.id;

        option.textContent =
            event.name + "（" +
            event.answers.length + "枚）";

        eventSelect.appendChild(option);

    });

    eventSelect.value = activeEventId;

    const current = events.find(
        event => event.id === activeEventId
    );

    document.getElementById("currentEventName")
        .textContent = current
            ? "集計中：" + current.name
            : "イベント未選択";

    eventNameInput.value = current?.name || "";

}


// イベントを読み込む

function loadEvent(id) {

    const event = events.find(
        item => item.id === id
    );

    if (!event) {
        return;
    }

    const previousId = activeEventId;

    activeEventId = id;

    try {

        persistEvents();

    } catch (error) {

        activeEventId = previousId;

        updateEventList();

        alert("イベントの切り替えに失敗しました。");

        return;

    }

    savedSurvey = event.survey;

    registeredAnswers = JSON.parse(
        JSON.stringify(event.answers)
    );

    activeTemplateId = null;

    if (event.survey) {

        applyTemplate({

            title: event.survey.title,

            questions: event.survey.questions.map(
                question => question.replace(/^Q\d+\.\s*/, "")
            ),

            includeComment: true,

            commentTitle: "ご意見・ご感想をお聞かせください。"

        });

    } else {

        applyTemplate({

            title: event.name,

            questions: [""],

            includeComment: true,

            commentTitle: "ご意見・ご感想をお聞かせください。"

        });

    }

    saveDraft();

    updateTemplateList();

    updateSummary();

    updateHistory();

    updateEventList();

    eventStatus.textContent =
        event.name + " を読み込みました。";

}


// 新規イベント作成

document.getElementById("createEvent")
    .addEventListener("click", function () {

        const name = eventNameInput.value.trim();

        if (!name) {

            alert("イベント名を入力してください。");

            return;

        }

        if (events.some(event => event.name === name)) {

            alert("同じ名前のイベントが存在します。");

            return;

        }

        const event = {

            id: createEventId(),

            name: name,

            survey: null,

            answers: [],

            createdAt:
                new Date().toLocaleString("ja-JP")

        };

        events.push(event);

        try {

            persistEvents();

        } catch (error) {

            events.pop();

            alert("イベントの保存に失敗しました。");

            return;

        }

        loadEvent(event.id);

        eventStatus.textContent =
            "新規イベントを作成しました。";

    });


// イベント切り替え

eventSelect.addEventListener("change", function () {

    if (pendingSurvey) {

        if (!confirm("未登録の回答があります。切り替えますか？")) {

            eventSelect.value = activeEventId;

            return;

        }

    }

    loadEvent(eventSelect.value);

});


// イベント名変更

document.getElementById("renameEvent")
    .addEventListener("click", function () {

        const event = events.find(
            item => item.id === activeEventId
        );

        const name = eventNameInput.value.trim();

        if (!event || !name) {

            alert("イベント名を入力してください。");

            return;

        }

        if (events.some(
            item => item.id !== activeEventId &&
                item.name === name
        )) {

            alert("同じ名前のイベントが存在します。");

            return;

        }

        const previousName = event.name;

        event.name = name;

        try {

            persistEvents();

        } catch (error) {

            event.name = previousName;

            alert("名前の保存に失敗しました。");

            return;

        }

        updateEventList();

        eventStatus.textContent =
            "イベント名を変更しました。";

    });


// イベント削除

document.getElementById("deleteEvent")
    .addEventListener("click", function () {

        if (events.length <= 1) {

            alert("最後のイベントは削除できません。");

            return;

        }

        const event = events.find(
            item => item.id === activeEventId
        );

        if (!event) return;

        if (!confirm(
            event.name +
            " を削除しますか？\n\n" +
            "登録済み回答 " +
            event.answers.length +
            " 枚も削除されます。"
        )) {

            return;

        }

        const previousEvents = events;
        const previousId = activeEventId;

        events = events.filter(
            item => item.id !== activeEventId
        );

        activeEventId = events[0].id;

        try {

            persistEvents();

        } catch (error) {

            events = previousEvents;
            activeEventId = previousId;

            alert("削除に失敗しました。");

            return;

        }

        loadEvent(activeEventId);

        eventStatus.textContent =
            "イベントを削除しました。";

    });


// 起動時にイベントを復元

if (!events.some(
    event => event.id === activeEventId
)) {

    activeEventId = events[0].id;

}

loadEvent(activeEventId);
// =================================
// 登録済み回答の編集システム
// =================================

const editDialog =
    document.getElementById("editDialog");

const editAnswerList =
    document.getElementById("editAnswerList");

const editRecordInfo =
    document.getElementById("editRecordInfo");

let editingIndex = null;

let editingEventId = null;


// 編集画面を開く

function openEditDialog(index) {

    if (!savedSurvey || !registeredAnswers[index]) {

        alert("回答データが見つかりません。");

        return;

    }

    editingIndex = index;

    editingEventId = activeEventId;

    const record = registeredAnswers[index];

    editRecordInfo.textContent =
        "回答番号：" + (index + 1) +
        " ／ 登録日時：" + record.date;

    editAnswerList.innerHTML = "";

    savedSurvey.questions.forEach((question, qIndex) => {

        const container =
            document.createElement("div");

        container.className = "edit-question";

        const label =
            document.createElement("strong");

        label.textContent = question;

        const select =
            document.createElement("select");

        select.className = "edit-answer-select";

        const options = [

            ["5", "5：非常に良い"],
            ["4", "4：良い"],
            ["3", "3：普通"],
            ["2", "2：悪い"],
            ["1", "1：非常に悪い"],
            ["blank", "未回答"],
            ["multiple", "複数回答"]

        ];

        options.forEach(([value, text]) => {

            const option =
                document.createElement("option");

            option.value = value;

            option.textContent = text;

            select.appendChild(option);

        });

        select.value = record.answers[qIndex] || "blank";

        container.appendChild(label);

        container.appendChild(select);

        editAnswerList.appendChild(container);

    });

    editDialog.showModal();

}


// 編集内容を保存する

document.getElementById("saveEdit")
    .addEventListener("click", function () {

        if (editingIndex === null) {
            return;
        }

        if (editingEventId !== activeEventId) {

            alert("イベントが変更されています。");

            editDialog.close();

            return;

        }

        if (!registeredAnswers[editingIndex]) {

            alert("回答データが見つかりません。");

            editDialog.close();

            return;

        }

        const newAnswers = Array.from(

            document.querySelectorAll(
                ".edit-answer-select"
            )

        ).map(select => select.value);

        if (newAnswers.length !== savedSurvey.questions.length) {

            alert("回答数が一致していません。");

            return;

        }

        const previousRecord =
            registeredAnswers[editingIndex];

        registeredAnswers[editingIndex] = {

            ...previousRecord,

            answers: newAnswers,

            updatedAt:
                new Date().toLocaleString("ja-JP")

        };

        if (!saveAnswers()) {

            registeredAnswers[editingIndex] =
                previousRecord;

            return;

        }

        updateSummary();

        updateHistory();

        updateEventList();

        editDialog.close();

        alert("回答内容を更新しました。");

    });


// 編集をキャンセルする

document.getElementById("cancelEdit")
    .addEventListener("click", function () {

        editDialog.close();

    });


// 編集画面を閉じた場合

editDialog.addEventListener("close", function () {

    editingIndex = null;

    editingEventId = null;

    editAnswerList.innerHTML = "";

});
// =================================
// 分析ダッシュボード
// =================================

const analysisColors = {

    "5": "#16a34a",
    "4": "#86c94b",
    "3": "#eab308",
    "2": "#f97316",
    "1": "#dc2626",
    "blank": "#cbd5e1",
    "multiple": "#9333ea"

};


// 回答数の集計

function getAnalysisCounts(questionIndex) {

    const counts = {

        "5": 0,
        "4": 0,
        "3": 0,
        "2": 0,
        "1": 0,
        "blank": 0,
        "multiple": 0

    };

    registeredAnswers.forEach(record => {

        const answer = record.answers[questionIndex];

        if (Object.hasOwn(counts, answer)) {

            counts[answer]++;

        }

    });

    return counts;

}


// 割合の計算

function analysisPercent(value, total) {

    if (total === 0) {
        return "―";
    }

    return (value / total * 100).toFixed(1) + "%";

}


// 円グラフの作成

function createPieChart(counts) {

    const container = document.createElement("div");

    container.className = "pie-container";

    const chart = document.createElement("div");

    chart.className = "pie-chart";

    const legend = document.createElement("div");

    legend.className = "pie-legend";

    const categories = [

        ["5", "評価5"],
        ["4", "評価4"],
        ["3", "評価3"],
        ["2", "評価2"],
        ["1", "評価1"],
        ["blank", "未回答"],
        ["multiple", "複数回答"]

    ];

    const total = Object.values(counts)
        .reduce((sum, count) => sum + count, 0);

    let currentAngle = 0;

    const segments = [];

    categories.forEach(([key, label]) => {

        const count = counts[key];

        const angle = total > 0
            ? count / total * 360
            : 0;

        const nextAngle = currentAngle + angle;

        if (count > 0) {

            segments.push(
                analysisColors[key] +
                " " + currentAngle + "deg " +
                nextAngle + "deg"
            );

        }

        currentAngle = nextAngle;

        const item = document.createElement("div");

        item.className = "legend-item";

        const color = document.createElement("span");

        color.className = "legend-color";

        color.style.backgroundColor =
            analysisColors[key];

        const text = document.createElement("span");

        text.textContent =
            label + "：" + count + "件（" +
            analysisPercent(count, total) + "）";

        item.appendChild(color);

        item.appendChild(text);

        legend.appendChild(item);

    });

    chart.style.background = segments.length

        ? "conic-gradient(" + segments.join(",") + ")"

        : "#e2e8f0";

    container.appendChild(chart);

    container.appendChild(legend);

    return container;

}


// ダッシュボード更新

function updateAnalysisDashboard() {

    const rankingContainer =
        document.getElementById("questionRanking");

    rankingContainer.innerHTML = "";

    document.getElementById("dashboardTotal")
        .textContent = registeredAnswers.length + "枚";

    let totalScore = 0;

    let totalValid = 0;

    let totalPositive = 0;

    let totalNegative = 0;

    let totalResponses = 0;

    const rankings = [];

    if (savedSurvey && registeredAnswers.length > 0) {

        savedSurvey.questions.forEach((question, index) => {

            const counts = getAnalysisCounts(index);

            let valid = 0;

            let scoreSum = 0;

            for (let score = 1; score <= 5; score++) {

                valid += counts[score];

                scoreSum += counts[score] * score;

            }

            totalScore += scoreSum;

            totalValid += valid;

            totalPositive += counts["5"] + counts["4"];

            totalNegative += counts["1"] + counts["2"];

            totalResponses += registeredAnswers.length;

            rankings.push({

                question: question,

                average: valid > 0
                    ? scoreSum / valid
                    : null

            });

        });

    }

    document.getElementById("dashboardAverage")
        .textContent = totalValid > 0
            ? (totalScore / totalValid).toFixed(2)
            : "―";

    document.getElementById("dashboardPositive")
        .textContent =
            analysisPercent(totalPositive, totalValid);

    document.getElementById("dashboardNegative")
        .textContent =
            analysisPercent(totalNegative, totalValid);

    document.getElementById("dashboardValid")
        .textContent =
            analysisPercent(totalValid, totalResponses);


    // 質問別ランキング

    rankings.sort((a, b) =>
        (b.average ?? -1) - (a.average ?? -1)
    );

    rankings.forEach((item, index) => {

        const row = document.createElement("div");

        row.className = "ranking-row";

        const rank = document.createElement("span");

        rank.className = "ranking-number";

        rank.textContent =
            item.average === null
                ? "―"
                : (index + 1) + "位";

        const name = document.createElement("span");

        name.className = "ranking-name";

        name.textContent = item.question;

        const score = document.createElement("span");

        score.className = "ranking-score";

        score.textContent =
            item.average === null
                ? "―"
                : item.average.toFixed(2);

        row.appendChild(rank);

        row.appendChild(name);

        row.appendChild(score);

        rankingContainer.appendChild(row);

    });

    if (rankings.length === 0) {

        rankingContainer.textContent =
            "まだ分析データがありません。";

    }


    // 既存の円グラフを削除

    document.querySelectorAll(".pie-container")
        .forEach(element => element.remove());


    // 質問別の円グラフを表示

    if (savedSurvey && registeredAnswers.length > 0) {

        const cards = document.querySelectorAll(
            "#summaryResults .summary-card"
        );

        cards.forEach((card, index) => {

            const counts = getAnalysisCounts(index);

            card.appendChild(createPieChart(counts));

        });

    }

}


// 既存の集計機能と連携

const originalUpdateSummary = updateSummary;

updateSummary = function () {

    originalUpdateSummary();

    updateAnalysisDashboard();

};


// 起動時に表示

updateSummary();
// =================================
// バックアップ・復元システム
// =================================

const backupStatus =
    document.getElementById("backupStatus");

const backupKeys = [
    "smartSurveyEvents",
    "smartSurveyTemplates",
    "smartSurveyDraft"
];


// ステータス表示

function showBackupStatus(message, error = false) {

    backupStatus.textContent = message;

    backupStatus.style.color =
        error ? "#dc2626" : "#16a34a";

}


// バックアップの作成

document.getElementById("exportBackup")
    .addEventListener("click", function () {

        try {

            saveDraft();

            persistEvents();

            const backup = {

                application: "SmartSurvey",

                version: 1,

                exportedAt: new Date().toISOString(),

                events: JSON.parse(
                    JSON.stringify(events)
                ),

                activeEventId: activeEventId,

                templates: JSON.parse(
                    JSON.stringify(surveyTemplates)
                ),

                draft: {
                    ...getTemplateData(),
                    activeId: activeTemplateId
                }

            };

            const json = JSON.stringify(
                backup,
                null,
                2
            );

            const blob = new Blob(
                [json],
                { type: "application/json" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            const date = new Date();

            const dateText =
                date.getFullYear() + "-" +
                String(date.getMonth() + 1)
                    .padStart(2, "0") + "-" +
                String(date.getDate())
                    .padStart(2, "0");

            link.href = url;

            link.download =
                "SmartSurvey_Backup_" +
                dateText + ".json";

            document.body.appendChild(link);

            link.click();

            link.remove();

            setTimeout(() => {

                URL.revokeObjectURL(url);

            }, 1000);

            showBackupStatus(
                "バックアップを作成しました。"
            );

        } catch (error) {

            console.error(error);

            showBackupStatus(
                "バックアップに失敗しました。",
                true
            );

        }

    });


// バックアップファイルの検証

function validateBackup(data) {

    if (!data || typeof data !== "object") {
        return false;
    }

    if (
        data.application !== "SmartSurvey" ||
        data.version !== 1
    ) {
        return false;
    }

    if (
        !Array.isArray(data.events) ||
        data.events.length === 0 ||
        !Array.isArray(data.templates)
    ) {
        return false;
    }

    const validAnswers = [
        "1", "2", "3", "4", "5",
        "blank", "multiple"
    ];

    const ids = new Set();

    for (const event of data.events) {

        if (
            !event ||
            typeof event.id !== "string" ||
            typeof event.name !== "string" ||
            !Array.isArray(event.answers)
        ) {
            return false;
        }

        if (ids.has(event.id)) {
            return false;
        }

        ids.add(event.id);

        if (event.survey !== null) {

            if (
                !event.survey ||
                typeof event.survey.title !== "string" ||
                !Array.isArray(event.survey.questions) ||
                event.survey.questions.length < 1 ||
                event.survey.questions.length > 8 ||
                !event.survey.questions.every(
                    q => typeof q === "string"
                )
            ) {
                return false;
            }

        }

        for (const record of event.answers) {

            if (
                !record ||
                !event.survey ||
                typeof record.date !== "string" ||
                !Array.isArray(record.answers) ||
                record.answers.length !==
                    event.survey.questions.length ||
                !record.answers.every(
                    answer => validAnswers.includes(answer)
                )
            ) {
                return false;
            }

        }

    }

    if (!ids.has(data.activeEventId)) {
        return false;
    }

    for (const template of data.templates) {

        if (
            !template ||
            typeof template.id !== "string" ||
            typeof template.title !== "string" ||
            !Array.isArray(template.questions) ||
            template.questions.length < 1 ||
            template.questions.length > 8 ||
            !template.questions.every(
                q => typeof q === "string"
            )
        ) {
            return false;
        }

    }

    if (
        !data.draft ||
        typeof data.draft.title !== "string" ||
        !Array.isArray(data.draft.questions) ||
        !data.draft.questions.every(
            q => typeof q === "string"
        )
    ) {
        return false;
    }

    return true;

}


// バックアップの読み込み

document.getElementById("importBackup")
    .addEventListener("change", async function () {

        const file = this.files[0];

        if (!file) {
            return;
        }

        let previousData = null;
        let writingStarted = false;

        try {

            const text = await file.text();

            const backup = JSON.parse(text);

            if (!validateBackup(backup)) {

                throw new Error(
                    "対応していないバックアップファイルです。"
                );

            }

            const totalAnswers = backup.events.reduce(

                (sum, event) =>
                    sum + event.answers.length,

                0

            );

            const confirmed = confirm(

                "バックアップを復元しますか？\n\n" +

                "イベント数：" +
                backup.events.length + "\n" +

                "回答数：" +
                totalAnswers + "枚\n\n" +

                "現在のデータは上書きされます。"

            );

            if (!confirmed) {
                return;
            }

            // 復元前のデータを退避

            previousData = {};

            backupKeys.forEach(key => {

                previousData[key] =
                    localStorage.getItem(key);

            });

            writingStarted = true;


            // バックアップデータを書き込む

            localStorage.setItem(

                "smartSurveyEvents",

                JSON.stringify({

                    events: backup.events,

                    activeEventId:
                        backup.activeEventId

                })

            );

            localStorage.setItem(

                "smartSurveyTemplates",

                JSON.stringify(backup.templates)

            );

            localStorage.setItem(

                "smartSurveyDraft",

                JSON.stringify(backup.draft)

            );

            showBackupStatus(
                "バックアップを復元しました。"
            );

            alert(
                "復元が完了しました。" +
                "画面を再読み込みします。"
            );

            location.reload();

        } catch (error) {

            console.error(error);

            let rollbackFailed = false;

            if (writingStarted && previousData) {

                try {

                    backupKeys.forEach(key => {

                        if (previousData[key] === null) {

                            localStorage.removeItem(key);

                        } else {

                            localStorage.setItem(
                                key,
                                previousData[key]
                            );

                        }

                    });

                } catch (rollbackError) {

                    console.error(rollbackError);

                    rollbackFailed = true;

                }

            }

            showBackupStatus(

                rollbackFailed

                    ? "復元と元データへの復帰に失敗しました。"

                    : "復元に失敗しました：" +
                      error.message,

                true

            );

        } finally {

            this.value = "";

        }

    });
    // =================================
// TAMAVA 画面切り替えシステム
// =================================

const navigationButtons =
    document.querySelectorAll(".nav-item");

const sidebar =
    document.getElementById("sidebar");

const mobileOverlay =
    document.getElementById("mobileOverlay");


// 要素が所属するカードを取得

function findPageCard(id) {

    const element = document.getElementById(id);

    return element ? element.closest("section.card") : null;

}


// 集計画面と回答履歴を分離

const analysisCard = findPageCard("summaryResults");

const historyContainer =
    document.getElementById("answerHistory");

const historyCard =
    document.createElement("section");

historyCard.className = "card";

historyCard.id = "historyPage";

historyCard.hidden = true;

if (historyContainer) {

    const historyHeading =
        historyContainer.previousElementSibling;

    if (
        historyHeading &&
        historyHeading.tagName === "H2"
    ) {

        historyCard.appendChild(historyHeading);

    } else {

        const heading = document.createElement("h2");

        heading.textContent = "回答履歴";

        historyCard.appendChild(heading);

    }

    historyCard.appendChild(historyContainer);

    const dialog =
        document.getElementById("editDialog");

    if (dialog) {
        historyCard.appendChild(dialog);
    }

    const resetButton =
        document.getElementById("resetAnswers");

    if (resetButton) {
        historyCard.appendChild(resetButton);
    }

    document.querySelector("main")
        .appendChild(historyCard);

}


// 各画面を設定

const pageGroups = {

    home: [
        document.getElementById("homePage")
    ],

    events: [
        findPageCard("eventSelect")
    ],

    create: [
        findPageCard("surveyTitle"),
        document.getElementById("printSection")
    ],

    scan: [
        findPageCard("imageInput")
    ],

    analysis: [
        findPageCard("count"),
        analysisCard
    ],

    history: [
        historyCard
    ],

    backup: [
        findPageCard("exportBackup")
    ]

};


let currentPage = "home";


// ホーム画面の情報を更新

function updateHomePage() {

    const currentEvent = events.find(
        item => item.id === activeEventId
    );

    document.getElementById("homeEventName")
        .textContent =
            currentEvent?.name || "イベント未選択";

    document.getElementById("homeCount")
        .textContent =
            registeredAnswers.length + "枚";

    document.getElementById("homeAverage")
        .textContent =
            document.getElementById("dashboardAverage")
                ?.textContent || "―";

    document.getElementById("homePositive")
        .textContent =
            document.getElementById("dashboardPositive")
                ?.textContent || "―";

    document.getElementById("homeEvents")
        .textContent = events.length + "件";

}


// モバイルメニューを閉じる

function closeMobileNavigation() {

    sidebar.classList.remove("mobile-open");

    mobileOverlay.hidden = true;

}


// 画面を切り替える

function showPage(pageName) {

    if (!Object.hasOwn(pageGroups, pageName)) {
        return;
    }

    const cards =
        document.querySelectorAll("main > section.card");

    cards.forEach(card => {

        card.hidden = true;

    });

    pageGroups[pageName].forEach(card => {

        if (!card) return;

        if (card.id === "printSection") {

            const paper =
                document.getElementById("surveyPaper");

            card.hidden = !paper.querySelector(".paper-title");

        } else {

            card.hidden = false;

        }

    });

    navigationButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );

    });

    currentPage = pageName;

    if (pageName === "home") {
        updateHomePage();
    }

    closeMobileNavigation();

    window.scrollTo(0, 0);

}


// サイドメニューのクリック処理

navigationButtons.forEach(button => {

    button.addEventListener("click", function () {

        showPage(button.dataset.page);

    });

});


// クイックアクセス

document.querySelectorAll("[data-open]")
    .forEach(button => {

        button.addEventListener("click", function () {

            showPage(button.dataset.open);

        });

    });


// スマートフォンのメニュー

document.getElementById("mobileMenu")
    .addEventListener("click", function () {

        sidebar.classList.toggle("mobile-open");

        mobileOverlay.hidden =
            !sidebar.classList.contains("mobile-open");

    });

mobileOverlay.addEventListener(
    "click",
    closeMobileNavigation
);


// アンケート認識用の座標を取得するため、
// 非表示の印刷プレビューを一時的に配置する

const originalRecognizeAnswers = recognizeAnswers;

recognizeAnswers = function (corrected) {

    const printSection =
        document.getElementById("printSection");

    const wasHidden = printSection.hidden;

    const previousStyle =
        printSection.getAttribute("style");

    if (wasHidden) {

        printSection.hidden = false;

        printSection.style.position = "absolute";

        printSection.style.left = "-10000px";

        printSection.style.top = "0";

        printSection.style.width = "900px";

        printSection.style.visibility = "hidden";

    }

    try {

        return originalRecognizeAnswers(corrected);

    } finally {

        if (previousStyle === null) {

            printSection.removeAttribute("style");

        } else {

            printSection.setAttribute(
                "style",
                previousStyle
            );

        }

        printSection.hidden = wasHidden;

    }

};


// ホーム画面と集計機能を連携

const summaryWithAnalysis = updateSummary;

updateSummary = function () {

    summaryWithAnalysis();

    updateHomePage();

};


// 初期画面

showPage("home");
// =================================
// スマートフォン読み取り最適化
// =================================

const autoAnalyzeCheckbox =
    document.getElementById("autoAnalyze");

const registerAndNextButton =
    document.getElementById("registerAndNext");

const scanNotification =
    document.getElementById("scanNotification");

let scanNotificationTimer;


// 集計枚数を更新

function updateScanCounter() {

    document.getElementById("scanCount")
        .textContent =
        registeredAnswers.length + "枚";

}


// 通知を表示

function showScanNotification(message) {

    clearTimeout(scanNotificationTimer);

    scanNotification.textContent = message;

    scanNotification.hidden = false;

    scanNotificationTimer = setTimeout(function () {

        scanNotification.hidden = true;

    }, 3000);

}


// スマートフォンの振動通知

function vibrateOnSuccess() {

    if (typeof navigator.vibrate === "function") {

        navigator.vibrate(100);

    }

}


// 読み取り状態を初期化

function resetScanState() {

    pendingSurvey = null;

    imageInput.value = "";

    cameraInput.value = "";

    preview.hidden = true;

    preview.removeAttribute("src");

    if (currentImageUrl) {

        URL.revokeObjectURL(currentImageUrl);

        currentImageUrl = null;

    }

    outputCanvas.hidden = true;

    document.getElementById("recognitionResult")
        .hidden = true;

    document.getElementById("answerList")
        .innerHTML = "";

    registerButton.disabled = true;

    registerAndNextButton.disabled = true;

    registerStatus.textContent = "";

    statusText.textContent =
        "次のアンケートを取り込んでください。";

    statusText.style.color = "#64748b";

}


// 読み取りリセットボタン

document.getElementById("clearScan")
    .addEventListener("click", function () {

        if (pendingSurvey) {

            if (!confirm("未登録の回答を破棄しますか？")) {

                return;

            }

        }

        resetScanState();

    });


// 画像読み込み後の自動解析

preview.addEventListener("load", function () {

    registerAndNextButton.disabled = true;

    if (!autoAnalyzeCheckbox.checked) {

        return;

    }

    if (!openCVReady) {

        return;

    }

    const paper =
        document.getElementById("surveyPaper");

    if (!paper.querySelector(".paper-question")) {

        statusText.textContent =
            "先にアンケート用紙を生成してください。";

        return;

    }

    setTimeout(function () {

        if (!preview.hidden && preview.naturalWidth) {

            analyzeImageButton.click();

        }

    }, 150);

});


// 登録ボタンの状態と連動

const scanButtonObserver = new MutationObserver(
    function () {

        registerAndNextButton.disabled =
            registerButton.disabled;

    }
);

scanButtonObserver.observe(registerButton, {

    attributes: true,

    attributeFilter: ["disabled"]

});


// 登録して次の撮影へ

registerAndNextButton.addEventListener(
    "click",
    function () {

        if (registerButton.disabled) {

            return;

        }

        const beforeCount =
            registeredAnswers.length;

        registerButton.click();

        // 登録成功を確認

        if (
            registeredAnswers.length !==
            beforeCount + 1
        ) {

            return;

        }

        vibrateOnSuccess();

        updateScanCounter();

        resetScanState();

        showScanNotification(
            "登録完了！ 現在 " +
            registeredAnswers.length + "枚"
        );

        // 次のカメラ撮影を開始

        cameraInput.click();

    }
);


// 通常登録時にも通知

registerButton.addEventListener("click", function () {

    if (
        registerStatus.textContent ===
        "回答を登録しました！"
    ) {

        updateScanCounter();

    }

});


// 集計システムと連携

const summaryWithHome = updateSummary;

updateSummary = function () {

    summaryWithHome();

    updateScanCounter();

};


// 自動解析設定の保存

autoAnalyzeCheckbox.addEventListener(
    "change",
    function () {

        try {

            localStorage.setItem(
                "smartSurveyAutoAnalyze",
                String(autoAnalyzeCheckbox.checked)
            );

        } catch (error) {

            console.error(error);

        }

    }
);


// 起動時の設定復元

try {

    const savedAutoAnalyze = localStorage.getItem(
        "smartSurveyAutoAnalyze"
    );

    if (savedAutoAnalyze !== null) {

        autoAnalyzeCheckbox.checked =
            savedAutoAnalyze === "true";

    }

} catch (error) {

    console.error(error);

}


updateScanCounter();