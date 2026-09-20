/*
==================================================
PROJECT CONFIGURATION
==================================================
*/

const PROJECTS = [

    {
        url:
            "https://www.roblox.com/games/11816042534/DCO-Thurs-Difficulty-Chart-Obby",

        description:
            "A game I created from scratch, entirely on my own. It is worth noting that this is the first game I’ve made and published."
    },


    {
        url:
            "https://www.roblox.com/games/134201953034119/Horror-Outbreaks",

        description:
            "I was responsible for a large part of the project's 3D modeling, animations, UI, and programming. The game was sold."
    },


    {
        url:
            "https://www.roblox.com/games/15316683107/Nearly-Impossible-Obby",

        description:
            "I was responsible for a game update in which I created the challenge system, handling both the programming and the interface."
    },


    {
        url:
            "https://www.roblox.com/games/124387865885397/MERGE-BRAINROT",

        description:
            "I was responsible for bug fixing related to game Data Stores and the creation of new dev products."
    },


    {
        url:
            "https://www.roblox.com/games/86223718444028/Brainrot-Training",

        description:
            "I was responsible for bringing a seasonal system from another game and implementing it in this project, which required working with scripts written entirely in Mandarin, as well as creating new developer products."
    },


    {
        url:
            "https://www.roblox.com/games/138182400257397/Draw-A-Friend",

        description:
            "I invested in and implemented new updates for the game, including new systems and a revamp of the overall interface. At its peak, the game reached over +9K CCUs."
    },


    {
        url:
            "https://www.roblox.com/games/89642885027451/Eat-Brainrot-for-fight",

        description:
            "I was responsible for creating an admin abuse system, fixing general bugs, and adding a spin wheel and a tutorial system."
    },


    {
        url:
            "https://www.roblox.com/games/81009770190603/Be-A-super-Brainrot",

        description:
            "I was responsible for a game update in which I created some new DevProducts and bug fixes."
    },


    {
        url:
            "https://www.roblox.com/games/124575823366391/Fling-Yourself",

        description:
            "I was responsible for a few updates that introduced the challenges system, the racing system, new pets, and new DevProducts."
    },


    {
        url:
            "https://www.roblox.com/games/98098523489327/Piano-Tower",

        description:
            "I was responsible for a few updates that introduced the challenges system, christmas event (Scripting + Building), play time rewards, improved daily rewards and new DevProducts."
    },


    {
        url:
            "https://www.roblox.com/games/97951308607848/RV-Chaos",

        description:
            "I created new updates that introduced new game modes, driving mechanic improvements, and daily rewards, and I helped implement new maps."
    },


    {
        url:
            "https://www.roblox.com/games/112603093038107/Ogs-Difficulty-Chart-Obby",

        description:
            "A game I published myself. I was responsible for all the programming and the interface, and provided some minor assistance with map construction."
    },


    {
        url:
            "https://www.roblox.com/games/118614517739521/Blind-Shot",

        description:
            "I was responsible for creating the troll menu and the admin abuse system. At its peak, the game reached over +50k CCUs."
    },


    {
        url:
            "https://www.roblox.com/games/101142855610124/Escape-Sniper-For-Brainrots",

        description:
            "I was responsible for general bug fixing, quests system and new DevProducts."
    },


    {
        url:
            "https://www.roblox.com/games/80660869325101/Escape-Glass-Bridge-For-Brainrots",

        description:
            "I was responsible for general bug fixing, admin abuse system, new Gamepasses and new DevProducts."
    },


    {
        url:
            "https://www.roblox.com/games/127426371793697/Dragon-Fighters-Tsunami-Escape",

        description:
            "I was responsible for general bug fixing, systems improvements, UI improvements and new DevProducts."
    },


    {
        url:
            "https://www.roblox.com/games/130361766615221/Get-Fat-to-Splash",

        description:
            "I was responsible for a few updates that introduced new Worlds, new Pets, new Events, new Items and rewarded Ads system."
    },


    {
        url:
            "https://www.roblox.com/games/100524540818516/Escape-SCP-For-Brainrots",

        description:
            "I was responsible for general bug fixing, new world, mutations system, lucky blocks system and UI improvements."
    },


    {
        url:
            "https://www.roblox.com/games/100034344773758/Generic-Blood-Sandbox-Shooter",

        description:
            "I was responsible for a few updates that introduced new game events, new weapons, limited items, general bug fixing, optimizations, leaderboards, new maps + map rotation system, new gameplay settings, mobile UI customization and new gamepasses and new DevProducts."
    },


    {
        url:
            "https://www.roblox.com/games/122889506854558/Find-and-snipe-Brainrot-update",

        description:
            "I was responsible for the admin abuse system, general bug fixing, UI fixes and new Gamepasses."
    },


    {
        url:
            "https://www.roblox.com/games/109422846863419/Lasso-a-Brainrot",

        description:
            "I was responsible for few updates that introduced new brainrots, new events, admin abuse system, bug fixes, rebirths system and new items."
    },


    {
        url:
            "https://www.roblox.com/games/113715117929887/Dragon-Ball-LAVA-Survival",

        description:
            "For that game, I did general bug fixing, map improvement and UI fixing."
    },


    {
        url:
            "https://www.roblox.com/games/136680208905701/Idle-Ball-Bounce",

        description:
            "I was responsible for general bug fixing, spin wheel, achievements and implementation of a new world."
    },


    {
        url:
            "https://www.roblox.com/games/122216176958450/Steal-A-Seed",

        description:
            "I was responsible for a huge update in the game that introduced trading system, admin abuse, seeds selling system (like grow a garden), +20 new plants and seed, shop UI improvement, new items, new codes, new area and more."
    }

];



/*
==================================================
DOM
==================================================
*/

const projectsContainer =
    document.getElementById("projects");


const totalVisitsElement =
    document.getElementById("total-visits");


const totalPlayersElement =
    document.getElementById("total-players");


const totalProjectsElement =
    document.getElementById("total-projects");



/*
==================================================
EXTRACT PLACE ID
==================================================
*/

function extractPlaceId(url) {

    try {

        const parsedUrl =
            new URL(url);


        const match =
            parsedUrl.pathname.match(
                /\/games\/(\d+)/
            );


        return match
            ? match[1]
            : null;

    } catch {

        return null;

    }

}



/*
==================================================
FORMAT EXACT NUMBER
==================================================
*/

function formatExactNumber(number) {

    if (
        number === null ||
        number === undefined
    ) {

        return "N/A";

    }


    return new Intl.NumberFormat(
        "en-US"
    ).format(number);

}

function formatNumberToMillions(number) {

    if (
        number === null ||
        number === undefined
    ) {
        return "N/A";
    }

    if (number >= 1_000_000) {
        return (number / 1_000_000).toFixed(1) + "M";
    }
}

/*
==================================================
FORMAT COMPACT NUMBER
==================================================
*/

function formatCompactNumber(number) {

    if (
        number === null ||
        number === undefined
    ) {

        return "N/A";

    }


    return new Intl.NumberFormat(
        "en-US",
        {
            notation: "compact",
            maximumFractionDigits: 1
        }
    ).format(number);

}



/*
==================================================
UPDATE HEADER STATISTICS
==================================================
*/

function updatePortfolioStats(
    robloxData
) {

    let totalVisits = 0;
    let totalPlayers = 0;
    let availableGames = 0;

    for (
        const data
        of robloxData.values()
    ) {
        if (!data?.game) {
            continue;
        }

        availableGames++;
        totalVisits += data.game.visits ?? 0;
        totalPlayers += data.game.playing ?? 0;
    }

    //Exact total visits
    totalVisitsElement.textContent = "+" + formatNumberToMillions(totalVisits);

    //Current combined players
    totalPlayersElement.textContent = "+" + formatExactNumber(totalPlayers);

    /*
    Number of projects listed

    We use PROJECTS.length rather
    than availableGames so that
    the statistic represents the
    actual portfolio size.
    */

    totalProjectsElement.textContent =
        formatExactNumber(
            PROJECTS.length
        );
}



/*
==================================================
CREATE CARD
==================================================
*/

function createProjectCard(
    project,
    robloxData
) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "project-card";


    /*
    ----------------------------------------------
    IMAGE
    ----------------------------------------------
    */

    const imageContainer =
        document.createElement(
            "div"
        );


    imageContainer.className =
        "project-image";


    const image =
        document.createElement(
            "img"
        );


    image.alt =
        robloxData?.game?.name ??
        "Roblox Project";


    image.src =
        project.image ??
        robloxData?.thumbnail ??
        "";


    image.addEventListener(
        "error",
        () => {

            image.onerror = null;

            image.style.display =
                "none";

        }
    );


    imageContainer.appendChild(
        image
    );



    /*
    ----------------------------------------------
    CONTENT
    ----------------------------------------------
    */

    const content =
        document.createElement(
            "div"
        );


    content.className =
        "project-content";



    /*
    TITLE
    */

    const title =
        document.createElement(
            "h2"
        );


    title.textContent =
        robloxData?.game?.name ??
        "Roblox Project";



    /*
    DESCRIPTION
    */

    const description =
        document.createElement(
            "p"
        );


    description.textContent =
        project.description;



    /*
    ----------------------------------------------
    STATS
    ----------------------------------------------
    */

    const stats =
        document.createElement(
            "div"
        );


    stats.className =
        "project-stats";


    stats.innerHTML = `

        <span>

            <i class="fas fa-users"></i>

            <span>
                ${
                    robloxData?.game
                        ? formatCompactNumber(
                            robloxData.game.playing
                        )
                        : "N/A"
                }
                Players
            </span>

        </span>


        <span>

            <i class="fas fa-eye"></i>

            <span>
                ${
                    robloxData?.game
                        ? formatCompactNumber(
                            robloxData.game.visits
                        )
                        : "N/A"
                }
                Visits
            </span>

        </span>

    `;



    /*
    ----------------------------------------------
    ACTION
    ----------------------------------------------
    */

    const action =
        document.createElement(
            "div"
        );


    action.className =
        "project-action";


    action.innerHTML = `

        <span>
            View on Roblox
        </span>

        <i class="fas fa-external-link-alt"></i>

    `;



    /*
    ----------------------------------------------
    APPEND
    ----------------------------------------------
    */

    content.appendChild(
        title
    );

    content.appendChild(
        description
    );

    content.appendChild(
        stats
    );

    content.appendChild(
        action
    );


    card.appendChild(
        imageContainer
    );

    card.appendChild(
        content
    );



    /*
    ----------------------------------------------
    OPEN ROBLOX
    ----------------------------------------------
    */

    card.addEventListener(
        "click",
        () => {

            window.open(
                project.url,
                "_blank",
                "noopener,noreferrer"
            );

        }
    );


    return card;

}



/*
==================================================
FETCH ROBLOX DATA
==================================================
*/

async function fetchRobloxData() {

    const placeIds =
        PROJECTS
            .map(
                project =>
                    extractPlaceId(
                        project.url
                    )
            )
            .filter(Boolean);


    if (!placeIds.length) {

        return new Map();

    }


    try {

        /*
        One request to our backend
        for all projects.
        */

        const response =
            await fetch(
                `/api/roblox?placeIds=${placeIds.join(",")}`
            );


        if (!response.ok) {

            throw new Error(
                `Backend returned ${response.status}`
            );

        }


        const result =
            await response.json();


        const map =
            new Map();


        for (
            const item
            of result.data ?? []
        ) {

            map.set(
                String(item.placeId),
                item
            );

        }


        return map;

    } catch (error) {

        console.error(
            "Failed to fetch Roblox data:",
            error
        );


        return new Map();

    }

}



/*
==================================================
LOAD PROJECTS
==================================================
*/

async function loadProjects() {

    projectsContainer.innerHTML =
        "";


    /*
    Show project count immediately.
    */

    totalProjectsElement.textContent =
        formatExactNumber(
            PROJECTS.length
        );



    /*
    ----------------------------------------------
    LOADING CARDS
    ----------------------------------------------
    */

    const loadingCards =
        PROJECTS.map(
            () => {

                const card =
                    document.createElement(
                        "article"
                    );


                card.className =
                    "project-card project-loading";


                card.innerHTML = `

                    <div class="project-image">
                    </div>

                    <div class="project-content">

                        <div class="loading-line title"></div>

                        <div class="loading-line"></div>

                        <div class="loading-line short"></div>

                    </div>

                `;


                return card;

            }
        );


    loadingCards.forEach(
        card =>
            projectsContainer.appendChild(
                card
            )
    );



    /*
    ----------------------------------------------
    GET ROBLOX DATA
    ----------------------------------------------
    */

    const robloxData =
        await fetchRobloxData();



    /*
    ----------------------------------------------
    UPDATE HEADER
    ----------------------------------------------
    */

    updatePortfolioStats(
        robloxData
    );



    /*
    ----------------------------------------------
    REMOVE LOADING
    ----------------------------------------------
    */

    projectsContainer.innerHTML =
        "";



    /*
    ----------------------------------------------
    CREATE REAL CARDS
    ----------------------------------------------
    */

    const sortedProjects = [...PROJECTS].sort(
    (a, b) => {
            const aPlaceId =
                extractPlaceId(a.url);

            const bPlaceId =
                extractPlaceId(b.url);


            const aData =
                robloxData.get(
                    String(aPlaceId)
                );

            const bData =
                robloxData.get(
                    String(bPlaceId)
                );


            const aPlayers =
                aData?.game?.playing ?? 0;

            const bPlayers =
                bData?.game?.playing ?? 0;


            return bPlayers - aPlayers;
        }
    );


    sortedProjects.forEach(
        (project, index) => {

            const placeId =
                extractPlaceId(
                    project.url
                );


            const data =
                robloxData.get(
                    String(placeId)
                );


            const card =
                createProjectCard(
                    project,
                    data
                );


            card.style.setProperty(
                "--animation-delay",
                `${index * 70}ms`
            );


            projectsContainer.appendChild(
                card
            );


            requestAnimationFrame(
                () => {

                    card.classList.add(
                        "visible"
                    );

                }
            );

        }
    );
}

loadProjects();