export const share = (message: string) => {
  if (navigator.share) {
    navigator
      .share({
        title: "Check this out!",
        text: "I found this great content!",
        url: message,
      })
      .then(() => console.log("Link shared successfully"))
      .catch((error) => console.error("Error sharing link:", error));
  } else {
    alert("Web Share API not supported in this browser");
  }
};
