import { cookies } from "next/headers";


import "./Playlists.css";

export default async function AllPlaylistsPage() {

    const cookieStore = await cookies();
    const accessTokenCookie = cookieStore.get("dat") || cookieStore.get("spotify_access_token");
    const accessToken = accessTokenCookie?.value;

    if (!accessToken) {
        return <div>Please log in to Spotify</div>;
    }

    const res = await fetch(`https://api.spotify.com/v1/me/playlists?limit=10&offset=0`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
    });

    if (!res.ok) {
        const err = await res.json();
        return <div>Spotify API error: {err?.error?.message || JSON.stringify(err)}</div>;
    }

    const data = await res.json();
    console.log(data);


    return (
        <div className="Playlist_container">
            {data.items.map(playlist => {
                const imageUrl = playlist.images?.[0]?.url;
                return (
                    <div className="playlist_box" key={playlist.id}>

                        {imageUrl && <img src={imageUrl} alt={playlist.name} />}
                        <h1>{playlist.name}</h1>

                        <p>{playlist.owner.display_name}</p>

       <audio controls src="/Lukrembo.mp3"></audio>
                    </div>
                );
            })}
        </div>
    );
}
