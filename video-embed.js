(() => {
  // React moves the original section into the live page after the scripts load.
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".wy-video-trigger");
    if (!trigger) return;

    const stage = trigger.closest(".wy-video-stage");
    const { videoId, videoTitle, videoDuration } = stage.dataset;
    const player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    player.title = videoTitle;
    player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allowFullscreen = true;
    stage.replaceChildren(player);
    player.focus({ preventScroll: true });

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "wy_video_play",
      video_provider: "youtube",
      video_id: videoId,
      video_title: videoTitle,
      video_duration_seconds: Number(videoDuration),
      page_path: window.location.pathname,
    });
  });
  document.documentElement.classList.add("wy-video-ready");
})();
