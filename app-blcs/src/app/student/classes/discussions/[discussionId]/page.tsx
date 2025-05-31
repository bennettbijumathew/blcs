// discussions-data.ts content (for reference, assume this is correctly imported)
// You should import this from your actual file, e.g.:
import { DiscussionContent, Reply, getDiscussionContent } from "../discussions-data";

// THIS IS THE CRITICAL CHANGE: "use client" MUST BE THE VERY FIRST LINE
'use client'; 

// Define the type for the props passed to the page component by Next.js App Router
interface DiscussionDetailPageProps {
    params: {
        discussionId: string;
    };
    // searchParams are optional. If you don't use them, you can remove this line.
    searchParams?: { [key: string]: string | string[] | undefined };
}

import { useState, useEffect } from 'react';
// REMOVED: useSearchParams import - it was unused, fixing the lint error.
import { useRouter } from 'next/navigation'; // Only import useRouter, as it is used.

import { ChevronLeftIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline'; // Assuming these icons are used

export default function DiscussionDetailPage({ params }: DiscussionDetailPageProps) {
    const router = useRouter(); // Initialize useRouter hook. It is used in navigation functions.
    const discussionId = params.discussionId; // Access discussionId directly from props.params

    // --- ALL REACT HOOKS MUST BE DECLARED AT THE TOP LEVEL AND UNCONDITIONALLY ---
    // This addresses the "React Hook "useEffect" is called conditionally" error.
    // The conditional logic happens *inside* the hooks, not around their declaration.
    const discussionContent: DiscussionContent | null = getDiscussionContent(discussionId);

    // Initialize posts state. Using `initialReplies || []` ensures `posts` is always an array,
    // even if `discussionContent` is null initially. Explicitly typing `Reply[]` prevents `any`.
    const [posts, setPosts] = useState<Reply[]>(discussionContent?.initialReplies || []);
    const [newPostContent, setNewPostContent] = useState<string>(''); // Explicitly type as string

    // This useEffect hook is now unconditionally called at the top level.
    useEffect(() => {
        // Logic inside the effect can be conditional.
        if (discussionContent) {
            // Mark all initial posts as read when entering the discussion page
            setPosts(prevPosts =>
                prevPosts.map(post => ({ ...post, read: true }))
            );
        }
    }, [discussionContent]); // Dependency on discussionContent

    // --- Event Handlers and Helper Functions ---
    const handleReturnToMainDiscussions = (unreadCount: number, totalCount: number, lastPostTime: number) => {
        const queryParams = new URLSearchParams();
        queryParams.append('unreadCount', unreadCount.toString());
        queryParams.append('totalCount', totalCount.toString());
        queryParams.append('lastPostTime', lastPostTime.toString());
        // router.push is used here
        router.push(`/student/classes/discussions?${queryParams.toString()}`);
    };

    const handlePostSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPostContent.trim()) {
            const newPost: Reply = { // Explicitly typed newPost to match Reply interface
                id: (posts.length + 1).toString(), // Simple ID generation
                author: 'You', // Replace with dynamic author from user context if available
                content: newPostContent.trim(),
                timestamp: Date.now(),
                date: new Date().toLocaleString(), // Generates a readable date string
                liked: false,
                likeCount: 0,
                read: true, // New posts are considered read by the poster
            };
            setPosts(prev => [...prev, newPost]); // Add new post to state
            setNewPostContent(''); // Clear the input field
        }
    };

    // --- Conditional Rendering for "Discussion Not Found" ---
    // This early return comes AFTER all hooks have been called, adhering to React rules.
    if (!discussionContent) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Discussion Not Found</h1>
                <p className="text-gray-600 mb-6">The discussion you are looking for does not exist.</p>
                <button
                    onClick={() => router.push('/student/classes/discussions')} // 'router' is used here
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-5 h-5" />
                    Back to Discussions
                </button>
            </div>
        );
    }

    // --- Main Component Render Logic ---
    // Calculate values
    const unreadPostsCount = posts.filter(post => !post.read).length;
    const totalPosts = posts.length;
    // Ensure lastPostTimestamp always has a number value, using 0 as fallback if no posts
    const lastPostTimestamp = posts.length > 0 ? posts[posts.length - 1].timestamp : 0; 

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="flex items-center mb-6">
                <button
                    onClick={() => handleReturnToMainDiscussions(unreadPostsCount, totalPosts, lastPostTimestamp)}
                    className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                    <ChevronLeftIcon className="w-5 h-5 mr-1" />
                    Back to All Discussions
                </button>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-6">{discussionContent.title}</h1>

            {/* Main Post Content */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
                {discussionContent.mainContent.map((paragraph, index) => (
                    <p key={index} className="text-gray-700 mb-2 last:mb-0">
                        {paragraph}
                    </p>
                ))}
                <div className="text-right text-sm text-gray-500 mt-2">
                    Posted by {discussionContent.author} on {discussionContent.datePosted}
                </div>
            </div>

            {/* Discussion Replies/Posts Area */}
            <div className="space-y-4 mb-8 h-[calc(100vh-400px)] overflow-y-auto pr-2 custom-scrollbar">
                {posts.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">No posts yet. Be the first to start the conversation!</div>
                ) : (
                    posts.map(post => (
                        <div key={post.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-gray-900">{post.author}</span>
                                <span className="text-sm text-gray-500">
                                    {post.date}
                                </span>
                            </div>
                            <p className="text-gray-700">{post.content}</p>
                            {/* Potential area for like/reply buttons for each post */}
                        </div>
                    ))
                )}
            </div>

            {/* New Post Form */}
            <form onSubmit={handlePostSubmit} className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md border border-gray-200">
                <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Write a new post..."
                    rows={1}
                    className="flex-grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none overflow-hidden"
                    onInput={(e) => { // Auto-resize textarea as content is typed
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = 'auto'; // Reset height
                        target.style.height = target.scrollHeight + 'px'; // Set to scroll height
                    }}
                />
                <button
                    type="submit"
                    className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!newPostContent.trim()} // Disable button if textarea is empty or just whitespace
                >
                    <PaperAirplaneIcon className="w-6 h-6 transform rotate-90" />
                </button>
            </form>
        </div>
    );
}
