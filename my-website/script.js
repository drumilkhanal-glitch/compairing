// Player data with local image paths
const playerData = {
    "Lionel Messi": { netWorth:"$400M", income:"$130M/year", children:"3", cars:"Luxury cars", performance:"Elite", goals:"800+", assists:"350+", trophies:"38", image:"https://media.gettyimages.com/id/1332997433/photo/barcelona-spain-lionel-messi-of-fc-barcelona-faces-the-media-during-a-press-conference-at-nou.jpg?s=612x612&w=0&k=20&c=b9qWut3kLhmxRO9lOi8mJRCmP-n7v8yWOMYIs1Wqgec=" },
    "Cristiano Ronaldo": { netWorth:"$1.2B", income:"$178M/year", children:"5", cars:"20+ luxury cars", performance:"Elite", goals:"850+", assists:"240+", trophies:"34", image:"https://media.gettyimages.com/id/2167147620/photo/riyadh-saudi-arabia-cristiano-ronaldo-of-al-nassr-celebrating-after-scores-the-1st-goal.jpg?s=612x612&w=0&k=20&c=Gu2nyprqwGwK0SUBdEGRZ8rvW68nIXBAJyj2fHYYzWU=" },
    "Neymar": { netWorth:"$400M", income:"$130M/year", children:"4", cars:"Luxury cars", performance:"Elite", goals:"400+", assists:"250+", trophies:"20+", image:"https://media.gettyimages.com/id/2200710217/photo/santos-brazil-neymar-of-santos-celebrates-the-second-goal-of-his-team-scored-by-tiquinho.jpg?s=612x612&w=0&k=20&c=mf0NDc8ZWW5PF6e15iOAlJNymIEIbF7Jjj-S64Hl1js=" },
    "Kylian Mbappé": { netWorth:"$250M", income:"$95M/year", children:"0", cars:"Luxury cars", performance:"World-class", goals:"300+", assists:"100+", trophies:"30+", image:"https://media.gettyimages.com/id/2148885257/photo/barcelona-spain-kylian-mbappe-of-paris-saint-germain-celebrates-victory-in-the-uefa-champions.jpg?s=612x612&w=0&k=20&c=NguN6byX512OBc3gX4do-JY5Z0zkxdt0tKV-3gTFGQ0=" },
    "Erling Haaland": { netWorth:"$150M", income:"$80M/year", children:"0", cars:"Luxury cars", performance:"Elite striker", goals:"300+", assists:"50+", trophies:"15+", image:"https://media.gettyimages.com/id/2168220190/photo/manchester-england-erling-haaland-of-manchester-city-celebrates-after-scoring-his-sides-first.jpg?s=612x612&w=0&k=20&c=9jDjrzeA2azlJXSl7n4ac-yYnHZHLGrYed4TxZN1ByE=" },
    "Kevin De Bruyne": { netWorth:"$75M", income:"$30M/year", children:"2", cars:"Luxury cars", performance:"Elite midfielder", goals:"100+", assists:"160+", trophies:"15+", image:"https://media.gettyimages.com/id/2213189737/photo/manchester-england-manchester-city-captain-kevin-de-bruyne-applauds-the-crowd-after-the.jpg?s=612x612&w=0&k=20&c=srMfbjifNwfaj7VGZg9YajoobUyoyx3aIw_gOBzCrwQ=" },
    "Mohamed Salah": { netWorth:"$90M", income:"$55M/year", children:"2", cars:"Luxury cars", performance:"Top-class winger", goals:"230+", assists:"100+", trophies:"10+", image:"https://media.gettyimages.com/id/2228630682/photo/liverpool-england-mohamed-salah-of-liverpool-during-the-pre-season-friendly-match-between.jpg?s=612x612&w=0&k=20&c=b2S1jvSFTE8j7yGuvMnMIV8YafFqN4Z8QhQmGh4oVws=" },
    "Robert Lewandowski": { netWorth:"$70M", income:"$30M/year", children:"2", cars:"Luxury cars", performance:"Elite striker", goals:"550+", assists:"150+", trophies:"20+", image:"https://media.gettyimages.com/id/1319472213/photo/munich-germany-robert-lewandowski-of-fc-bayern-muenchen-raises-the-top-goalscorer-of-the.jpg?s=612x612&w=0&k=20&c=0GzRJiqQhNTRC6rBFBmXecnkahIg3ZMmSwveLNXMnts=" },
    "Harry Kane": { netWorth:"$70M", income:"$25M/year", children:"3", cars:"Luxury cars", performance:"Elite forward", goals:"350+", assists:"120+", trophies:"Few", image:"https://imgs.search.brave.com/cZtEr92jb3PhEu1GcelYtEoP41_SGlQvngGJlXwAC2M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nYWxsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMTMvSGFy/cnktS2FuZS1Gb290/YmFsbGVyLnBuZw" },
    "Karim Benzema": { netWorth:"$100M", income:"$104M/year", children:"3", cars:"Luxury cars", performance:"Elite forward", goals:"400+", assists:"180+", trophies:"30+", image:"https://imgs.search.brave.com/kpLAilkjGyNo_6GLwsRAiVNoMmnMFqDUX_F67NpLrF8/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi81LzVmL0th/cmltX0JlbnplbWFf/UGljay5qcGcvNTEy/cHgtS2FyaW1fQmVu/emVtYV9QaWNrLmpw/Zw" },
    "Luka Modrić": { netWorth:"$50M", income:"$15M/year", children:"4", cars:"Luxury cars", performance:"Elite midfielder", goals:"100+", assists:"150+", trophies:"25+", image:"https://imgs.search.brave.com/3H0DbiRo2NLaP7sHAK9k_-tNQnGK8v2Pg2SXSGK0c90/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTA4/Mjk5NDkxOC9waG90/by9tYWRyaWQtc3Bh/aW4tbHVrYS1tb2Ry/aWMtb2YtcmVhbC1t/YWRyaWQtcHJlc2Vu/dHMtaGlzLWJhbGxv/bi1kb3ItdHJvcGh5/LXByaW9yLXRvLXRo/ZS1sYS1saWdhLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1z/TklXRk1ucWU3STVn/QW9ZdTAtNVdFaTRh/VG1KOUJuU2RuR2VG/bWxiLUJFPQ" },
    "Virgil van Dijk": { netWorth:"$40M", income:"$15M/year", children:"2", cars:"Luxury cars", performance:"Elite defender", goals:"50+", assists:"30+", trophies:"10+", image:"https://imgs.search.brave.com/bQ8mYZPDDrIJwEcXRHWYKHZJT7yC_3stS1iVUNu5KoY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMwMS5ueXQuY29t/L2F0aGxldGljL3Vw/bG9hZHMvd3AvMjAy/NS8xMS8wNjEzNDQx/Mi9HZXR0eUltYWdl/cy0yMjQ1MDM2MDU2/LXNjYWxlZC1lMTc2/MjQ1NDc1MzQwMC0x/MDI0eDY4My5qcGc_/d2lkdGg9MTkyMCZx/dWFsaXR5PTcwJmF1/dG89d2VicA "},
    "Jude Bellingham": { netWorth:"$60M", income:"$44M/year", children:"0", cars:"Modern cars", performance:"World-class young star", goals:"100+", assists:"80+", trophies:"7+", image:"https://imgs.search.brave.com/-2rPM-6MOc2S4HOwJA5D_Rte4LO096gMMRkUtCZdXZM/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi9mL2Y5LzI1/dGhfTGF1cmV1c19X/b3JsZF9TcG9ydHNf/QXdhcmRzXy1fUmVk/X0NhcnBldF8tX0p1/ZGVfQmVsbGluZ2hh/bV8tXzI0MDQyMl8x/OTA1NTEtMl8lMjhj/cm9wcGVkJTI5Lmpw/Zy81MTJweC0yNXRo/X0xhdXJldXNfV29y/bGRfU3BvcnRzX0F3/YXJkc18tX1JlZF9D/YXJwZXRfLV9KdWRl/X0JlbGxpbmdoYW1f/LV8yNDA0MjJfMTkw/NTUxLTJfJTI4Y3Jv/cHBlZCUyOS5qcGc" },
    "Vinícius Júnior": { netWorth:"$50M", income:"$60M/year", children:"0", cars:"Luxury cars", performance:"Top winger", goals:"120+", assists:"90+", trophies:"10+", image:"https://imgs.search.brave.com/BnKF5TQK5xRzghy4b4KhPp0xBoFB3gthR89MUVoU9uk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kZWZl/bnNhY2VudHJhbC5j/b20vdXBsb2Fkcy9z/MS80Ni80OS80MS8z/L3ZpbmljaXVzLWp1/bmlvci1jZWxlYnJh/Y2lvbi1nb2xfMTE3/XzEyMDB4Njc1Lndl/YnA" },
    "Bukayo Saka": { netWorth:"$25M", income:"$10M/year", children:"0", cars:"Cars", performance:"Top winger", goals:"70+", assists:"60+", trophies:"Domestic Cup titles", image:"https://imgs.search.brave.com/hUKWp-JNRsN7M8J50PhJT5hHk7PBwaq-Eau2oztqpnk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTcx/NTk0NjI5My9waG90/by9sZW5zLWZyYW5j/ZS1idWtheW8tc2Fr/YS1vZi1hcnNlbmFs/LWR1cmluZy10aGUt/dWVmYS1jaGFtcGlv/bnMtbGVhZ3VlLW1h/dGNoLWJldHdlZW4t/cmMtbGVucy1hbmQu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PWhBOFB3dkhienFk/MFB3bFltYmplbE5Y/U0ZxWHZFRU9oMV9u/OGlYbVlJbm89" },
    "Son Heung-min": { netWorth:"$40M", income:"$18M/year", children:"0", cars:"Luxury cars", performance:"Elite forward", goals:"220+", assists:"110+", trophies:"Few", image:"https://imgs.search.brave.com/qIi_j5ORX0XfpOjwmJTIThHiFi8Rew4VPDnEyJYBN9g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTIz/NDMyODI1NC9qYS8l/RTMlODIlQjklRTMl/ODMlODglRTMlODMl/ODMlRTMlODIlQUYl/RTMlODMlOTUlRTMl/ODIlQTklRTMlODMl/ODgvbWlsdG9uLWtl/eW5lcy1lbmdsYW5k/LWhldW5nLW1pbi1z/b24tb2YtdG90dGVu/aGFtLWhvdHNwdXIt/ZHVyaW5nLXRoZS1w/cmUtc2Vhc29uLWZy/aWVuZGx5LmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1PS2R1/Q0VDWC1Ld08zQmRR/MG1NSGI1emx2cHVa/QjZJM21yQ1A5OURo/WUZBPQ" },
    "Bernardo Silva": { netWorth:"$40M", income:"$18M/year", children:"1", cars:"Cars", performance:"Top midfielder", goals:"70+", assists:"120+", trophies:"20+", image:"https://imgs.search.brave.com/c9ZQ9fHTMTjfeX2ys4SfZruVln7eBCN5iYKvi9nq-mY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQy/MTY0NzkxNi9waG90/by9zZXZpbGxlLXNw/YWluLWJlcm5hcmRv/LXNpbHZhLW9mLW1h/bmNoZXN0ZXItY2l0/eS1sb29rcy1vbi1k/dXJpbmctdGhlLXVl/ZmEtY2hhbXBpb25z/LWxlYWd1ZS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9NW8t/QWRsUWZUSUI3bmNS/RkFRbHBMNGJfbE83/T0RZODlDOEZLVzI2/N2hvST0" },
    "Bruno Fernandes": { netWorth:"$35M", income:"$15M/year", children:"2", cars:"Cars", performance:"Elite midfielder", goals:"100+", assists:"120+", trophies:"Few", image:"https://imgs.search.brave.com/4JoVGfIYsy13ZP1tRsmiS333Dg-KP0zlYfU8aqyt4F4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/YS50cmFuc2Zlcm1h/cmt0LnRlY2hub2xv/Z3kvcG9ydHJhaXQv/YmlnLzI0MDMwNi0x/NjgzODgyNzY2Lmpw/Zz9sbT0x" },
    "Phil Foden": { netWorth:"$30M", income:"$15M/year", children:"0", cars:"Cars", performance:"World-class young midfielder", goals:"80+", assists:"70+", trophies:"15+", image:"ihttps://imgs.search.brave.com/qsdDl6B4kajCC9KLK_FpAsh1ksj6rVdV7j506jZo6Lo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9lZGl0b3Jp/YWwvaW1hZ2UtZWRp/dG9yaWFsL001VDlR/NjE2TTF6YlkxNTlO/akV4TWpZPS9waGls/LWZvZGVuLWVuZ2xh/bmQtNDQwbnctMTQ0/MDA0MjdrYy5qcGc" },
    "Martin Ødegaard": { netWorth:"$25M", income:"$12M/year", children:"0", cars:"Cars", performance:"Top midfielder", goals:"80+", assists:"90+", trophies:"Domestic league & cup titles", image:"https://imgs.search.brave.com/71bFcZ3lzzjyA3kDFejgoDhW9zTfjdt9-ridTSfX44c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/YS50cmFuc2Zlcm1h/cmt0LnRlY2hub2xv/Z3kvcG9ydHJhaXQv/YmlnLzMxNjI2NC0x/Njc4ODc3NjUxLmpw/Zz9sbT0x" },
    "Joshua Kimmich": { netWorth:"$35M", income:"$15M/year", children:"1", cars:"Cars", performance:"Elite midfielder/defender", goals:"40+", assists:"80+", trophies:"20+", image:"https://imgs.search.brave.com/69ILn7oNhyoWpbAMbTYryAe7z9QypiBeMLjiuI_Xzgg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/YS50cmFuc2Zlcm1h/cmt0LnRlY2hub2xv/Z3kvcG9ydHJhaXQv/YmlnLzE2MTA1Ni0x/Njk2NTgzMjM5Lmpw/Zz9sbT0x" },
    "Pelé": { netWorth:"$100M", income:"Historic contracts", children:"7", cars:"Classic luxury cars", performance:"GOAT legendary", goals:"1,280+", assists:"N/A", trophies:"World Cups x3 + club trophies", image:"https://imgs.search.brave.com/E-cN7OPFPqONjBcGvFeV7V6pUIz_mB9gJdkBdEwOkZ0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wZW9w/bGUuY29tL3RobWIv/OFA4Ml85VmFNR1ha/RHcwMEpSeTFfSE93/a1hJPS80MDAweDAv/ZmlsdGVyczpub191/cHNjYWxlKCk6bWF4/X2J5dGVzKDE1MDAw/MCk6c3RyaXBfaWNj/KCk6Zm9jYWwoODM5/eDM1OTo4NDF4MzYx/KS8xLXBlbGUteW91/bmctMTk2MS02Y2Fj/Mjk0MGUzYmY0YTQ5/YWZlMzMyMzlhNjY3/ZmMxNS5qcGc" },
    "Diego Maradona": { netWorth:"$100M estate", income:"Historic earnings", children:"5+", cars:"Classic luxury cars", performance:"Legendary", goals:"350+", assists:"200+", trophies:"World Cup, league titles", image:"https://imgs.search.brave.com/vSQ6U7pENHBCB-6FmlUmf0cxnH4vscB_QSlR8b0U5AQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cmFkaW9mcmFuY2Uu/ZnIvcGlrYXBpL2lt/YWdlcy85ZmZiMjEx/Ni0wODhkLTQ3YmIt/OGU4MC0xMjY0Y2Rl/MjE2MTYvcmF3P3dl/YnA9ZmFsc2U" }
};

// Populate dropdowns
const playerSelects = [document.getElementById("player1"), document.getElementById("player2")];
Object.keys(playerData).forEach(player => {
    playerSelects.forEach(select => {
        const option = document.createElement("option");
        option.value = player;
        option.textContent = player;
        select.appendChild(option);
    });
});

// Compare players
document.getElementById("compareBtn").addEventListener("click", () => {
    ["player1", "player2"].forEach(id => {
        const card = document.getElementById(`${id}-card`);
        const playerName = document.getElementById(id).value;
        if(playerName){
            const data = playerData[playerName];
            card.innerHTML = `
                <h2>${playerName}</h2>
                <img src="${data.image}" alt="${playerName}" class="player-img">
                <p><strong>Net Worth:</strong> ${data.netWorth}</p>
                <p><strong>Income:</strong> ${data.income}</p>
                <p><strong>Children:</strong> ${data.children}</p>
                <p><strong>Cars:</strong> ${data.cars}</p>
                <p><strong>Performance:</strong> ${data.performance}</p>
                <p><strong>Goals:</strong> ${data.goals}</p>
                <p><strong>Assists:</strong> ${data.assists}</p>
                <p><strong>Trophies:</strong> ${data.trophies}</p>
            `;
        } else {
            card.innerHTML = "";
        }
    });
});
