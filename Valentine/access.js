(() => {
  const startAt = new Date(2027, 1, 7);
  window.VALENTINE_START_AT = startAt;

  const path = window.location.pathname.toLowerCase();
  const isComingSoon = path.endsWith("/timer/coming-soon.html");
  const isActivities = path.endsWith("/activities.html");
  const isMainPage = path.endsWith("/main/index.html");
  const hasStarted = new Date() >= startAt;
  let isAuthenticated = false;

  try {
    const user = sessionStorage.getItem("valentine-user");
    isAuthenticated =
      sessionStorage.getItem("valentine-authenticated") === "true" &&
      ["amaya", "chiranjit"].includes(user);
  } catch (error) {
    console.error("Unable to verify the login session.", error);
  }

  if (!hasStarted) {
    if (!isComingSoon) {
      window.location.replace("../Timer/coming-soon.html");
      return;
    }

    document.documentElement.classList.add("route-allowed");
    return;
  }

  if (isComingSoon) {
    window.location.replace("../Login/login.html");
    return;
  }

  if ((isMainPage || isActivities) && !isAuthenticated) {
    window.location.replace("../Login/login.html");
    return;
  }

  document.documentElement.classList.add("route-allowed");
})();
