const ROBLOX_UNIVERSE_API =
    "https://apis.roblox.com/universes/v1/places";

const ROBLOX_GAMES_API =
    "https://games.roblox.com/v1/games";

const ROBLOX_THUMBNAIL_API =
    "https://thumbnails.roblox.com/v1/games/icons";


/*
==================================================
HELPERS
==================================================
*/

function json(data, status = 200) {

    return new Response(
        JSON.stringify(data),
        {
            status,

            headers: {
                "Content-Type": "application/json; charset=utf-8",

                // Allows CDN/browser caching for 30 seconds.
                "Cache-Control":
                    "public, s-maxage=30, stale-while-revalidate=60"
            }
        }
    );

}


function isValidId(value) {

    return /^\d+$/.test(value);

}


/*
==================================================
PLACE ID -> UNIVERSE ID
==================================================
*/

async function getUniverseId(placeId) {

    try {

        const response = await fetch(
            `${ROBLOX_UNIVERSE_API}/${placeId}/universe`
        );


        if (!response.ok) {

            console.error(
                `Universe lookup failed for ${placeId}:`,
                response.status
            );

            return null;
        }


        const data =
            await response.json();


        return data.universeId ?? null;

    } catch (error) {

        console.error(
            `Universe lookup error for ${placeId}:`,
            error
        );

        return null;
    }

}


/*
==================================================
GAME DATA
==================================================
*/

async function getGameData(universeIds) {

    if (!universeIds.length) {
        return [];
    }


    try {

        const response = await fetch(
            `${ROBLOX_GAMES_API}?universeIds=${universeIds.join(",")}`
        );


        if (!response.ok) {

            throw new Error(
                `Games API returned ${response.status}`
            );

        }


        const data =
            await response.json();


        return data.data ?? [];

    } catch (error) {

        console.error(
            "Failed to fetch Roblox game data:",
            error
        );

        return [];
    }

}


/*
==================================================
THUMBNAILS
==================================================
*/

async function getThumbnails(universeIds) {

    if (!universeIds.length) {
        return [];
    }


    try {

        const response = await fetch(
            `${ROBLOX_THUMBNAIL_API}?universeIds=${universeIds.join(",")}&size=512x512&format=Png&isCircular=false`
        );


        if (!response.ok) {

            throw new Error(
                `Thumbnail API returned ${response.status}`
            );

        }


        const data =
            await response.json();


        return data.data ?? [];

    } catch (error) {

        console.error(
            "Failed to fetch Roblox thumbnails:",
            error
        );

        return [];
    }

}


/*
==================================================
MAIN FUNCTION
==================================================
*/

export default {

    async fetch(request) {

        const url =
            new URL(request.url);


        const rawPlaceIds =
            url.searchParams.get("placeIds");


        if (!rawPlaceIds) {

            return json(
                {
                    error:
                        "Missing placeIds parameter."
                },
                400
            );

        }


        /*
        Remove duplicates and invalid values.
        */

        const placeIds = [
            ...new Set(
                rawPlaceIds
                    .split(",")
                    .map(id => id.trim())
                    .filter(isValidId)
            )
        ];


        if (!placeIds.length) {

            return json(
                {
                    error:
                        "No valid Place IDs provided."
                },
                400
            );

        }


        /*
        Prevent excessively large requests.
        */

        if (placeIds.length > 50) {

            return json(
                {
                    error:
                        "A maximum of 50 games can be requested at once."
                },
                400
            );

        }


        /*
        ==========================================
        1. PLACE -> UNIVERSE
        ==========================================
        */

        const universeResults =
            await Promise.all(
                placeIds.map(
                    async placeId => {

                        const universeId =
                            await getUniverseId(
                                placeId
                            );


                        return {
                            placeId,
                            universeId
                        };

                    }
                )
            );


        /*
        ==========================================
        2. GET UNIVERSE DATA
        ==========================================
        */

        const universeIds =
            universeResults
                .map(
                    result =>
                        result.universeId
                )
                .filter(Boolean);


        const games =
            await getGameData(
                universeIds
            );


        /*
        ==========================================
        3. GET THUMBNAILS
        ==========================================
        */

        const thumbnails =
            await getThumbnails(
                universeIds
            );


        /*
        ==========================================
        INDEX RESULTS
        ==========================================
        */

        const gamesByUniverse =
            new Map();


        for (const game of games) {

            gamesByUniverse.set(
                String(game.id),
                game
            );

        }


        const thumbnailsByUniverse =
            new Map();


        for (const thumbnail of thumbnails) {

            thumbnailsByUniverse.set(
                String(thumbnail.targetId),
                thumbnail.imageUrl ?? null
            );

        }


        /*
        ==========================================
        4. BUILD RESPONSE
        ==========================================
        */

        const result =
            universeResults.map(
                ({ placeId, universeId }) => {

                    if (!universeId) {

                        return {
                            placeId,
                            universeId: null,
                            game: null,
                            thumbnail: null
                        };

                    }


                    const game =
                        gamesByUniverse.get(
                            String(universeId)
                        );


                    const thumbnail =
                        thumbnailsByUniverse.get(
                            String(universeId)
                        ) ?? null;


                    return {

                        placeId,

                        universeId,

                        game: game
                            ? {
                                id: game.id,

                                name:
                                    game.name,

                                playing:
                                    game.playing,

                                visits:
                                    game.visits
                            }
                            : null,

                        thumbnail

                    };

                }
            );


        /*
        ==========================================
        5. RESPONSE
        ==========================================
        */

        return json({
            data: result
        });

    }

};