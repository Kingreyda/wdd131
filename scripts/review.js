let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

if (window.location.search) {
  reviewCount++;
  localStorage.setItem("reviewCount", reviewCount);
  // Remove query parameters from the URL so refreshing won't count again
  window.history.replaceState({}, document.title, window.location.pathname);
}

document.querySelector("#reviewCount").textContent = reviewCount;
