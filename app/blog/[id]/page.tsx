async function getData(id: string) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    {
      next: { revalidate: 60 }, // Revalidate data every 60 seconds
    },
  );
  return response.json();
}

type Props = {
  params: {
    id: string;
  };
};

export async function generateMetadata({
  params,
}: Props): Promise<{ title: string; description: string }> {
  const { id } = await params;
  const post = await getData(id);
  return {
    title: post.title,
    description: `Read more about post ${post.id}`,
  };
}

export default async function Post({ params }: Props): Promise<JSX.Element> {
  const { id } = await params;
  const post = await getData(id);
  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}
