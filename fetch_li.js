fetch('https://www.linkedin.com/in/ayush-shirke-b06366298/')
  .then(r => r.text())
  .then(t => {
    const match = t.match(/<meta property="og:image" content="([^"]+)"/);
    console.log(match ? match[1] : 'Not found');
  })
  .catch(console.error);
