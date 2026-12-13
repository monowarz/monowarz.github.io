// Fill these in when the actual reel and analytics account are ready.
export const siteSettings = {
  showreel: {youtubeId: '', poster: '/images/showreel.webp', title: 'Showreel'},
  analyticsToken: '',
  availability: 'Currently a junior, focused on fellowships and scholarships and looking ahead to creative internships after graduation.'
};
export const showreelReady = /^[-\w]{11}$/.test(siteSettings.showreel.youtubeId);
