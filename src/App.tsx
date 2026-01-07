
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PostList } from "./components/PostsList";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
        <h1>Posts</h1>
        <PostList />
      </div>
    </QueryClientProvider>
  );
}

export default App;
