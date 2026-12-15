// Never substitute artwork from a different business for a missing image.
for (const image of document.querySelectorAll('main.profile figure img')) {
  const unavailable = () => {
    const figure = image.closest('figure');
    if (figure.classList.contains('profile-media') || figure.classList.contains('profile-feature')) {
      figure.hidden = true;
    }
  };
  image.addEventListener('error', unavailable, {once:true});
  if (image.complete && !image.naturalWidth) unavailable();
}
