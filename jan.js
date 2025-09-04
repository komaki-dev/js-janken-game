let win = 0;
let lose = 0;
let draw = 0;
let matchCount = 0;
let logArray = JSON.parse(localStorage.getItem("logList")) || [];

function hands(hand) {
  const handItem = ["グー", "チョキ", "パー"];
  const user = handItem.indexOf(hand);

  const aiChoice = Math.floor(Math.random() * handItem.length);
  const userItem = handItem[user];
  const aiItem = handItem[aiChoice];

  console.log(user, aiChoice, handItem[user], handItem[aiChoice]);

  return { userItem, aiItem, user, aiChoice };
}

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const hand = this.dataset.hand; // rook, scissors, paperどれか
    matchCount += 1;
    const { userItem, aiItem, user, aiChoice } = hands(hand);
    const result = match(user, aiChoice);
    handImage(user, aiChoice);
    finalResult(matchCount, userItem, aiItem, result);
    winRate(matchCount);
    const logData = {
      count: logArray.length + 1,
      user: userItem,
      ai: aiItem,
      result: result,
    };
    logArray.push(logData);
  });
});

function match(user, ai) {
  const result = document.getElementById("result");
  const countWin = document.getElementById("win");
  const countLose = document.getElementById("lose");
  const countDraw = document.getElementById("draw");
  let outcome = "";

  if (user === ai) {
    outcome = "あいこ！";
    result.innerText = outcome;
    countDraw.innerText = parseInt(countDraw.innerText) + 1;
    draw += 1;
  } else if ((user + 1) % 3 === ai) {
    outcome = "勝ち！";
    result.innerText = outcome;
    countWin.innerText = parseInt(countWin.innerText) + 1;
    win += 1;
  } else {
    outcome = "負け！";
    result.innerText = outcome;
    countLose.innerText = parseInt(countLose.innerText) + 1;
    lose += 1;
  }
  console.log(win, lose, draw);
  return outcome;
}

function handImage(userChoice, aiChoice) {
  const userHand = document.getElementById("userHand");
  const aiHand = document.getElementById("aiHand");

  userHand.innerText = "";
  aiHand.innerText = "";

  const handsImage = [
    { src: "img/guu.png", alt: "グー" },
    { src: "img/choki.png", alt: "チョキ" },
    { src: "img/paa.png", alt: "パー" },
  ];
  const userImg = document.createElement("img");
  userImg.src = handsImage[userChoice].src;
  userImg.alt = handsImage[userChoice].alt;
  userImg.classList.add("hand-img");
  userHand.appendChild(userImg);
  userImg.classList.add("animate");
  userImg.addEventListener("animationend", () => {
    userImg.classList.remove("animate");
  });

  const aiImg = document.createElement("img");
  aiImg.src = handsImage[aiChoice].src;
  aiImg.alt = handsImage[aiChoice].alt;
  aiImg.classList.add("hand-img");
  aiHand.appendChild(aiImg);
  aiImg.classList.add("animate");
  aiImg.addEventListener("animationend", () => {
    aiImg.classList.remove("animate");
  });
}

function finalResult(count, user, ai, result) {
  const resultTable = document.getElementById("resultTable");
  const tr = document.createElement("tr");
  const tdCount = document.createElement("td");
  const tdUser = document.createElement("td");
  const tdAi = document.createElement("td");
  const tdResult = document.createElement("td");

  tdCount.innerText = count;
  tdUser.innerText = user;
  tdAi.innerText = ai;
  tdResult.innerText = result;

  tr.appendChild(tdCount);
  tr.appendChild(tdUser);
  tr.appendChild(tdAi);
  tr.appendChild(tdResult);

  resultTable.appendChild(tr);
  if (matchCount === 10) {
    const rateText = document.getElementById("winRate");
    let { rate, win } = winRate(count);
    rateText.innerText = `${count}戦中 ${win}勝！ 勝率 ${rate.toFixed(
      1
    )} %！！`;
    rateText.style.fontSize = "32px";

    document.getElementById("resultModal").classList.remove("hidden");
  }
}

function winRate(count) {
  let rate = (win / count) * 100;
  console.log(rate);
  return { rate, win };
}

document.getElementById("backBtn").addEventListener("click", function () {
  document.getElementById("resultModal").classList.add("hidden");

  const resultBtnArea = document.getElementById("resultBtn");

  if (!document.getElementById("showResultBtn")) {
    const resultBtn = document.createElement("button");
    resultBtn.id = "showResultBtn";
    resultBtn.innerText = "結果を見る";
    resultBtn.classList.add("btn-style");
    resultBtnArea.appendChild(resultBtn);

    resultBtn.addEventListener("click", function () {
      const rateText = document.getElementById("winRate");
      let { rate, win } = winRate(matchCount);
      rateText.innerText = `${matchCount}戦中 ${win}勝！ 勝率 ${rate.toFixed(
        1
      )} %！！`;
      rateText.style.fontSize = "32px";
      document.getElementById("resultModal").classList.remove("hidden");
      document.getElementById("saveBtn").classList.remove("hidden");
    });
  }
});

document.getElementById("reStartBtn").addEventListener("click", function () {
  location.reload();
});

document.getElementById("saveBtn").addEventListener("click", function () {
  localStorage.setItem("logList", JSON.stringify(logArray));
  document.getElementById("saveBtn").classList.add("hidden");
});

// ChatGPTに相談して実装（サンプルコードをベースにカスタマイズ）
document.getElementById("csvBtn").addEventListener("click", function () {
  const logData = JSON.parse(localStorage.getItem("logList")) || [];

  if (logData.length === 0) {
    alert("保存されたログがありません");
    return;
  }

  //csvヘッダー
  let csvContent = "対戦数,自分の手,相手の手,勝敗\n";

  logData.forEach((log) => {
    csvContent += `${log.count},${log.user},${log.ai},${log.result}\n`;
  });

  //Blob作成
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

  //ダウンロード用リンク作成
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "janken_log.csv";
  link.click();
});
