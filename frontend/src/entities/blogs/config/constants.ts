import { BlogType } from "src/shared/config";
import { generateId } from "src/shared/utils";

export const blogs: BlogType[] = [
  {
    id: "1",
    title: "Understanding React Environment Variables",
    date: "2024-02-05",
    description:
      "Learn how to use environment variables in Create-React-App (CRA) for better configuration management.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "2",
    title: "Deploying a React App to Production",
    date: "2024-02-04",
    description:
      "A step-by-step guide to deploying a Create-React-App project to a hosting provider like Vercel, Netlify, or AWS.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "3",
    title: "Best Practices for React Performance Optimization",
    date: "2024-02-03",
    description:
      "Improve your React app's performance with lazy loading, memoization, and optimizing re-renders.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "4",
    title: "State Management in React: Redux vs Context API",
    date: "2024-02-02",
    description:
      "A comparison of Redux and the Context API for managing global state in React applications.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "5",
    title: "Building a Custom Hook in React",
    date: "2024-02-01",
    description:
      "Learn how to create and use custom hooks in React to reuse logic efficiently.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "6",
    title: "How to Use React Router for Navigation",
    date: "2024-01-31",
    description:
      "Implement routing in your React applications using React Router for seamless navigation.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "7",
    title: "Unit Testing in React with Jest and React Testing Library",
    date: "2024-01-30",
    description:
      "A beginner-friendly guide to writing unit tests for your React components using Jest and RTL.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "8",
    title: "Using Tailwind CSS with React",
    date: "2024-01-29",
    description:
      "Discover how to integrate Tailwind CSS into your React projects for rapid styling and a better developer experience.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "9",
    title: "Building a CRUD App with React and Firebase",
    date: "2024-01-28",
    description:
      "A hands-on tutorial on creating a full-featured CRUD application using React and Firebase Firestore.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
  {
    id: "10",
    title: "React vs Next.js: Which One Should You Choose?",
    date: "2024-01-27",
    description:
      "A detailed comparison of React and Next.js, discussing SSR, SEO, and performance benefits.",
    image:
      "https://www.digitain.com/wp-content/uploads/2024/08/digitain-events-2024-1024x613.png",
  },
];

export const newBlogMock: BlogType = {
  id: generateId(),
  title: "",
  date: "",
  description: "",
  image: "",
};

export const initialState: {
  isLoading: boolean;
  error: string;
  blogs: BlogType[];
  activeBlogId: BlogType["id"];
  newBlog: BlogType;
} = {
  isLoading: false,
  error: "",
  blogs: blogs,
  activeBlogId: "",
  newBlog: newBlogMock,
};
