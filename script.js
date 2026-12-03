const repositoryList = document.querySelector("#repository-list");

function renderRepositories(repositories) {
  repositoryList.replaceChildren();

  for (const repository of repositories) {
    const item = document.createElement("li");
    item.className = "repository-card";

    const link = document.createElement("a");
    link.href = repository.url;
    link.textContent = repository.repository;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const description = document.createElement("p");
    description.textContent = repository.description;

    const date = document.createElement("time");
    date.dateTime = repository.starredAt;
    date.textContent = `Starred ${new Intl.DateTimeFormat(undefined, {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(new Date(`${repository.starredAt}T00:00:00Z`))}`;

    item.append(link, description, date);
    repositoryList.append(item);
  }
}

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }
    return response.json();
  })
  .then((repositories) => {
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }
    renderRepositories(repositories);
  })
  .catch((error) => {
    console.error("Failed to load starred repositories:", error);
    repositoryList.replaceChildren();
    const message = document.createElement("li");
    message.className = "status-message";
    message.textContent = "Repositories could not be loaded. Please try again later.";
    repositoryList.append(message);
  });
