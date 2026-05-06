fetch('https://leetcode.com/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: '{ matchedUser(username: "ayushshirke123") { profile { userAvatar } } }'
  })
}).then(r => r.json()).then(d => {
  console.log(d.data.matchedUser.profile.userAvatar);
}).catch(console.error);
