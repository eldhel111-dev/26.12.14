// 게시글 형태로 타입 선언

export type Post = {
  id: number;
  tittle: string;
  content: string;
};

// TODO: DB로 전환
// 샘플데이터
const posts: Post[] = [
  {
    id: 1,
    tittle: "React 초보 강의",
    content: "React.js Typescript로 학습시작",
  },
  {
    id: 2,
    tittle: "Next.js 초보 강의",
    content: "Next.js 학습시작, 프론트엔드 + 백엔드 프레임워크",
  },
];

export async function getPosts() {
  return posts;
}

// 특정 id의 데이터 반환
export async function getPost(id: number) {
  return posts.find((post) => post.id === id);
}
