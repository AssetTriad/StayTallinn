document.addEventListener('DOMContentLoaded', function () {
	const yearSpan = document.getElementById('year');
	if (yearSpan) {
		yearSpan.textContent = String(new Date().getFullYear());
	}

	const header = document.querySelector('.site-header');
	if (header) {
		const onScroll = function () {
			header.classList.toggle('is-scrolled', window.scrollY > 48);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
	}
});
