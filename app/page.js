
import { cookies } from "next/headers";

export default async function Home() {

  const cookieStore = await cookies();
  if (!cookieStore.has("dat")) {
    return (
      <div>
        <h1>Please log in</h1>
        <a href="/login">Go to Login Page</a>
      </div>
    );
  }

  const accessTokenCookie = cookieStore.get("dat");

  const response = await fetch("https://api.spotify.com/v1/me", {
    headers: {
      Authorization: `Bearer ${accessTokenCookie.value} `
    }

  });


  return (
    <div>
      <div>
        <h1>Welcome to the Home Page</h1>
      </div>

      <div>

        <a href="login">Logout</a>

      </div>

      <div>

        <a href="Playlists">Playlists</a>

      </div>
    </div>

  );
}

