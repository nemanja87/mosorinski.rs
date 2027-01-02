# mosorinski.rs
Personal literary website of Nemanja Mošorinski

## Priče, eseji i RSS

Lista objavljenih priča i eseja nalazi se u `_data/stories.json`, redom od najnovijih ka starijim. GitHub Pages (Jekyll) iz te liste automatski generiše prvih pet najava na naslovnoj strani, celokupnu arhivu `price.html` i RSS na `https://mosorinski.rs/feed.xml`.

Pri objavljivanju nove priče dodati njen javni HTML i ilustraciju, uneti jednu novu stavku na početak liste (kopirati strukturu prethodne stavke, koristiti tačan datum objavljivanja na sajtu u RFC 822 formatu u polju `published_rfc822`; npr. Sat, 02 Jan 2027 14:00:00 +0100), i dopuniti sitemap. Putanja i identitet (GUID) moraju ostati isti kod kasnijih uređivanja. U feed ulaze samo kratki javni citati, napomene i linkovi, nikako neobjavljeni rukopisi ili recenzije knjiga. Nije potrebno ručno menjati RSS ili kartice pri dodavanju teksta.

Goodreads Author Blog može se povezati preko opcije Add a pre-existing blog i URL-a `https://mosorinski.rs/feed.xml`.
