const adventuresContainer = document.querySelector("#adventures");
const errorMessage = document.querySelector("#error-message");

function createAdventureCard(adventure) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = adventure.name;
  card.append(title);

  const summary = document.createElement("p");
  summary.textContent = adventure.description;
  card.append(summary);

  if (adventure.difficulty) {
    const difficulty = document.createElement("span");
    difficulty.className = "card-meta";
    difficulty.textContent = adventure.difficulty;
    card.append(difficulty);
  }

  return card;
}

async function loadAdventures() {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) {
      throw new Error(`Could not load data.json (${response.status})`);
    }

    const data = await response.json();
    if (typeof data.description !== "string" || !Array.isArray(data.adventures)) {
      throw new Error("data.json must include a description and an adventures array");
    }

    document.querySelector("#page-description").textContent = data.description;
    document.querySelector("#adventure-count").textContent = `${data.adventures.length} ${data.adventures.length === 1 ? "adventure" : "adventures"}`;
    document.querySelector("#page-title").textContent = data.title || "D6 Dungeons";
    document.title = data.title || "D6 Dungeons";

    adventuresContainer.replaceChildren();
    if (data.adventures.length === 0) {
      const message = document.createElement("p");
      message.className = "message";
      message.textContent = "No adventures yet. Add one to data.json to get started.";
      adventuresContainer.append(message);
      return;
    }

    for (const adventure of data.adventures) {
      if (typeof adventure.name !== "string" || typeof adventure.description !== "string") {
        throw new Error("Each adventure must include a name and description");
      }
      adventuresContainer.append(createAdventureCard(adventure));
    }
  } catch (error) {
    adventuresContainer.replaceChildren();
    errorMessage.textContent = `Unable to display adventures: ${error.message}`;
    errorMessage.hidden = false;
  }
}

loadAdventures();
