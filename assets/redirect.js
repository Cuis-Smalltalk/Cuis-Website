// A section that moved to another page has its own link, with its old anchor as the id
const section = document.getElementById(location.hash.slice(1));
location.replace(section ? section.href : document.querySelector('a').href + location.hash);
