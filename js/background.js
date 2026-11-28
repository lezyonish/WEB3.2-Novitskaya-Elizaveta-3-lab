const backgroundVideo = document.createElement('video');
backgroundVideo.className = 'background-video';
backgroundVideo.src = 'video/sakura.mp4';
backgroundVideo.autoplay = true;
backgroundVideo.loop = true;
backgroundVideo.muted = true;
backgroundVideo.defaultMuted = true;
backgroundVideo.playsInline = true;
backgroundVideo.preload = 'metadata';
backgroundVideo.setAttribute('aria-hidden', 'true');

const backgroundTint = document.createElement('div');
backgroundTint.className = 'background-tint';
backgroundTint.setAttribute('aria-hidden', 'true');

document.body.append(backgroundVideo, backgroundTint);
