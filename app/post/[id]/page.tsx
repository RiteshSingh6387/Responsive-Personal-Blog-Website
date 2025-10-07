import { PostDetailContent } from "@/components/post-detail-content"

export default function PostPage({ params }: { params: { id: string } }) {
  return <PostDetailContent postId={params.id} />
}
