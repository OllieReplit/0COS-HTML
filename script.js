// script.js
const container = document.querySelector(".video-grid");

videos.forEach(video => {
  const videoCard = document.createElement("div");
  videoCard.classList.add("video-card");

  videoCard.innerHTML = `
    <a href="watch.html?id=${video.id}">
      <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail" />
    </a>
    <div class="video-info">
      <div class="video-title">${video.title}</div>
      <div class="video-channel">${video.channel}</div>
      <div class="video-meta">${video.views} views • ${video.date}</div>
    </div>
  `;

  container.appendChild(videoCard);
});

