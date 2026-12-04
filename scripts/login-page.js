const loginInp = document.querySelectorAll(".inp-area input");
const loginBtn = document.querySelector(".btn-area a");
const rbuttn = document.getElementById("Rebuttn")

// THIS IS FUCKING HORRIBLE YOU FUCKING RETARD FIXTHIS SHIT LATER!!!!!!!!
const SUPABASE_URL = "https://uglwmchoodfrgtqxdcam.supabase.co";
const SUPABASE_KEY = "sb_publishable_WHCWW5ZpjFCsgbh4fWHmpA_sE7fLDJn";

async function getGameData() {
    const response = await fetch(
        `${SUPABASE_URL}/rest/v1/live_game_data?select=*`,
        {
            method: "GET",
            headers: {
                "apikey": SUPABASE_KEY,
                "Authorization": "Bearer " + SUPABASE_KEY
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to get game data");
    }

    const records = await response.json();

    const gameData = {};

    for (const record of records) {
        gameData[record.data_key] = record.data_value;
    }

    return gameData;
}

async function updateUserData() {
    const username = localStorage.getItem("username");
    const rank = localStorage.getItem("rank");
    const score = localStorage.getItem("score");
    try {
        const data = await getGameData();

        localStorage.setItem("username", data.playerName ?? "Unknown");
        localStorage.setItem("score", data.score ?? 0);
        localStorage.setItem("rank", data.rank ?? 0);

        } catch (error) {
            console.error(error);
    }
    finally {
        console.log(username, score, rank);
    }
}



rbuttn.addEventListener("click", function(event) {
    event.preventDefault(); // Stops the link from opening the URL
    updateUserData();
    const username = localStorage.getItem("username");
    const rank = localStorage.getItem("rank");
    const score = localStorage.getItem("score");

    // show data to user.
    let avatarUrl = `images/ranks/${rank}rank.png`;
    document.querySelectorAll(".userPfp").forEach((img) => {
      img.src = avatarUrl;
    });      
    let userNameElements = document.querySelectorAll("#profile-name");
    userNameElements.forEach((element) => {
      element.textContent = username;
    });
    let scorenameElem = document.querySelectorAll("#username");
    scorenameElem.forEach((element) => {
      element.textContent = `@${score}`;
    });
    alert(username);
});

let btnOver = () => {
  loginBtn.style.backgroundColor = "rgb(12, 144, 225)";
  loginBtn.style.border = "1px solid rgb(12, 144, 225)";
};
let btnOut = () => {
  loginBtn.style.backgroundColor = "rgb(29, 161, 242)";
  loginBtn.style.border = "1px solid rgb(29, 161, 242)";
};

document.addEventListener("keyup", () => {
  let checker = 0;
  loginInp.forEach((inp) => {
    if (inp.value != "") {
      checker++;
    } else checker = 0;
  });

  if (checker == 2) {
    loginBtn.style.opacity = "1";
    loginBtn.style.cursor = "pointer";
    loginBtn.addEventListener("mouseover", btnOver, true);
    loginBtn.addEventListener("mouseout", btnOut, true);
  } else {
    loginBtn.style.opacity = "0.5";
    loginBtn.style.cursor = "initial";
    loginBtn.removeEventListener("mouseover", btnOver, true);
    loginBtn.removeEventListener("mouseout", btnOut, true);
  }
});



const form = document.querySelector('.form');

form.addEventListener('submit', (e)=>e.preventDefault());