import type { MDXComponents } from "mdx/types";

// MDX 본문 요소 스타일. 디자인 확정 후 컴포넌트로 교체 예정.
const components: MDXComponents = {
  h2: (props) => <h2 className="mb-16 mt-64 font-body-3xl-bold" {...props} />,
  h3: (props) => <h3 className="mb-12 mt-32 font-body-xl-semibold" {...props} />,
  p: (props) => <p className="my-16 font-body-lg-regular text-muted-foreground" {...props} />,
  ul: (props) => (
    <ul
      className="my-16 list-disc space-y-4 pl-20 font-body-lg-regular text-muted-foreground"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
