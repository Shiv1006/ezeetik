import { buildMetadata } from "@/lib/seo";
import { fetchProfileByUsernameServer } from "@/lib/server-data";
import ProfileClient from "@/components/ProfileClient";

export const revalidate = 60;

function decodeName(raw) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export async function generateMetadata({ params }) {
  const { name } = await params;
  const username = decodeName(name);
  const data = await fetchProfileByUsernameServer(username);

  if (!data || !data.user) {
    return buildMetadata({
      title: `Creator Profile | EzeeTik`,
      description: `Survey creator profile on EzeeTik.`,
      path: `/profile/${encodeURIComponent(username)}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: `@${data.user.username} — Survey Creator Profile | EzeeTik`,
    description:
      data.user.bio ||
      `Explore public surveys and polls created by @${data.user.username} on EzeeTik.`,
    path: `/profile/${encodeURIComponent(data.user.username)}`,
  });
}

export default async function ProfilePage({ params }) {
  const { name } = await params;
  const username = decodeName(name);
  const data = await fetchProfileByUsernameServer(username);

  return <ProfileClient initialData={data} username={username} />;
}
