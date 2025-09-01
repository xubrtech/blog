/* eslint-disable @typescript-eslint/no-explicit-any */
import { client } from "../sanity/lib/client";
export default async function Home() {
  const posts = await client.fetch(`*[_type == "post"]{title, slug, body}`);

  return (
    <div>
      <h1 className="text-blue-700 flex justify-center">My Blog</h1>
      {posts.map((post: any) => (
        <div key={post.slug.current}>
          <h2 className="text-red-500">{post.title}</h2>
        </div>
      ))}
    </div>
  );
}
