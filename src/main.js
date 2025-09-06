const textarea = document.getElementById("textarea");
const charCountDisplay = document.getElementById("char-count");
const colorModeBtn = document.querySelector(".color-mode");
const countCharacters = document.querySelector(".count-characters");
const countWords = document.querySelector(".count-words");
const countSentence = document.querySelector(".count-sentence");
const body = document.body;

colorModeBtn.addEventListener("click", function (e) {
  body.classList.toggle("dark-mode");
});

// function charCount(text) {
//   const charactersObj = {};
//   for (let char of text) {
//     // if (!charactersObj[char]) charactersObj[char] = 0;
//     // charactersObj[char]++;
//     // charactersObj[char] = charactersObj[char] + 1 || 1;
//     charactersObj[char] = (charactersObj[char] || 0) + 1;
//     if (charactersObj[char] > maxCount) maxCount = charactersObj[char];
//   }
//   return charactersObj;
// }

// function countDisplay(obj) {
//   charCountDisplay.innerHTML = "";
//   for (let char in obj) {
//     if (obj[char] > 0) {
//       charCountDisplay.innerHTML += `<p class="character">${char}: ${obj[char]}</p>`;
//     }
//     // const letterDiv = document.createElement("div");
//     // letterDiv.classList.add(".letter");
//     // letterDiv.innerHTML = ``
//   }
// }

// textarea.addEventListener("input", function (e) {
//   const text = textarea.value.replace(/\s+/g, "");
//   const charObj = charCount(text);
//   countDisplay(charObj);
//   console.log(charObj);
// });

function charCount(text) {
  const charactersObj = {};
  let maxCount = 0;

  for (let char of text) {
    if (char >= "a" && char <= "z") {
      charactersObj[char] = (charactersObj[char] || 0) + 1;
      if (charactersObj[char] > maxCount) maxCount = charactersObj[char];
    }
  }

  charCountDisplay.innerHTML = "";

  for (let letter in charactersObj) {
    const count = charactersObj[letter];
    const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;

    const letterDiv = document.createElement("div");
    letterDiv.classList.add(".letter");
    letterDiv.innerHTML = `<strong>${letter}</strong>: ${count} time
    <div class="progress-bar">
        <div class="progress-fill" style="width: ${percentage}%"></div>
    </div>`;
    charCountDisplay.appendChild(letterDiv);
  }
}

function lettersCount(text) {
  const textLength = text.length;
  const totalChar = textLength.toString().padStart(2, "0");
  countCharacters.textContent = totalChar;
}

function wordsCount(text) {
  const wordsLength = text.trim().split(/\s+/).length;
  countWords.textContent = wordsLength;
}

textarea.addEventListener("input", function (e) {
  const text = textarea.value.replace(/\s+/g, "");
  console.log(text);
  // Letters count
  lettersCount(text);
  //Word Count
  console.log(textarea.value.trim().split(/\s+/));
  charCount(text);
});
