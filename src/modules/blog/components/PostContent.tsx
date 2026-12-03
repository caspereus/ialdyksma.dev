import { CustomMDX } from '@/modules/blog/components/mdx';

type PostContentProps = {
  content: string;
};

function PostContent(props: PostContentProps) {
  const { content } = props;
  return <CustomMDX source={content} />;
}

export default PostContent;
