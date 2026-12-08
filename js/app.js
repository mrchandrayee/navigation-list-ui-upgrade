(() => {
  const labels = {
    connections: "Connections",
    following: "Following & followers",
    groups: "Groups",
    events: "Events",
    pages: "Pages",
    newsletters: "Newsletters"
  };

  function activate(item, list, feedback) {
    list.querySelectorAll("button").forEach(button => {
      const active = button === item;
      button.classList.toggle("is-active", active);
      if (list.classList.contains("premium-list")) {
        button.setAttribute("aria-current", active ? "page" : "false");
      }
    });
    feedback.textContent = `${labels[item.dataset.network]} selected`;
  }

  const basicList = document.querySelector(".basic-list");
  const premiumList = document.querySelector(".premium-list");
  const basicFeedback = document.querySelector(".basic-selection");
  const premiumFeedback = document.querySelector(".premium-selection");

  basicList.querySelectorAll("button").forEach(item => {
    item.addEventListener("click", () => activate(item, basicList, basicFeedback));
  });

  premiumList.querySelectorAll("button").forEach(item => {
    item.addEventListener("click", () => activate(item, premiumList, premiumFeedback));
  });

  premiumList.querySelector('[data-network="connections"]').setAttribute("aria-current", "page");
})();