// discussions-data.ts content (for reference, assume this is correctly imported)
// You should import this from your actual file, e.g.:
import { DiscussionContent, Reply, getDiscussionContent } from '@/lib/discussions-data'; // Adjust path as needed

// Define the type for the props passed to the page component
// This is the standard way Next.js passes dynamic route parameters
interface DiscussionDetailPageProps {
    params: {
        discussionId: string;
    };
    // If you have search params (e.g., ?foo=bar), you'd add:
    // searchParams?: { [key: string]: string | string[] | undefined };
}


// Start of your page.tsx content
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeftIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline'; // Assuming these are used

// Your DiscussionContent and Reply interfaces should be imported from discussions-data.ts

export default function DiscussionDetailPage({ params }: DiscussionDetailPageProps) { // <-- FIX HERE
    // The params object is now directly available from props, so you don't need useParams()
    // const params = useParams(); // REMOVE THIS LINE
    const router = useRouter();
    const discussionId = params.discussionId; // Use params directly from props

    // FIX: Change the type annotation from 'undefined' to 'null'
    const discussionContent: DiscussionContent | null = getDiscussionContent(discussionId);

    // Initialize state with a check for discussionContent being null
    const [posts, setPosts] = useState<Reply[]>(discussionContent ? discussionContent.initialReplies : []); // Explicitly type posts as Reply[]
    const [newPostContent, setNewPostContent] = useState('');

    useEffect(() => {
        if (discussionContent) {
            // Mark all posts as read when entering the discussion page
            // Note: This modifies the local state. For persistent 'read' status,
            // you'd need to update a backend and/or local storage.
            setPosts(prevPosts =>
                prevPosts.map(post => ({ ...post, read: true }))
            );
        }
    }, [discussionContent]); // Dependency on discussionContent to re-run if it changes (though unlikely with static data)


    const handleReturnToMainDiscussions = (unreadCount: number, totalCount: number, lastPostTime: number) => {
        const queryParams = new URLSearchParams();
        queryParams.append('unreadCount', unreadCount.toString());
        queryParams.append('totalCount', totalCount.toString());
        queryParams.append('lastPostTime', lastPostTime.toString());
        router.push(`/student/classes/discussions?${queryParams.toString()}`);
    };

    const handlePostSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPostContent.trim()) {
            const newPost: Reply = { // Ensure newPost matches Reply interface
                id: (posts.length + 1).toString(), // Simple ID generation, convert to string
                author: 'You', // Or get from auth context
                content: newPostContent.trim(),
                timestamp: Date.now(),
                date: new Date().toLocaleString(), // Generate date string for display
                liked: false,
                likeCount: 0,
                read: true, // New posts are always read by the poster
            };
            setPosts(prev => [...prev, newPost]);
            setNewPostContent('');

            // In a real app, you would send this new post to your backend.
            // After successful backend update, you might then update the state.
        }
    };

    if (!discussionContent) {
        // Handle case where discussion content is not found (e.g., show a 404 message or redirect)
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Discussion Not Found</h1>
                <p className="text-gray-600 mb-6">The discussion you are looking for does not exist.</p>
                <button
                    onClick={() => router.push('/student/classes/discussions')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-5 h-5" />
                    Back to Discussions
                </button>
            </div>
        );
    }

    // Calculate dynamic values for return button
    // Ensure you import and use `countUnreadReplies` from `discussions-data.ts` if needed.
    // For local state, this filter is fine.
    const unreadPostsCount = posts.filter(post => !post.read).length; // Simple count for local state
    const totalPosts = posts.length;
    const lastPostTimestamp = posts.length > 0 ? posts[posts.length - 1].timestamp : Date.now(); // Or 0 if no posts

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


            <div className="space-y-4 mb-8 h-[calc(100vh-400px)] overflow-y-auto pr-2 custom-scrollbar">
                {posts.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">No posts yet. Be the first to start the conversation!</div>
                ) : (
                    posts.map(post => (
                        <div key={post.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-gray-900">{post.author}</span>
                                <span className="text-sm text-gray-500">
                                    {post.date} {/* Use the 'date' property from Reply interface */}
                                </span>
                            </div>
                            <p className="text-gray-700">{post.content}</p>
                            {/* You might add reply functionality here later */}
                        </div>
                    ))
                )}
            </div>

            <form onSubmit={handlePostSubmit} className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md border border-gray-200">
                <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Write a new post..."
                    rows={1}
                    className="flex-grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none overflow-hidden"
                    onInput={(e) => { // Auto-resize textarea
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = 'auto';
                        target.style.height = target.scrollHeight + 'px';
                    }}
                />
                <button
                    type="submit"
                    className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!newPostContent.trim()}
                >
                    <PaperAirplaneIcon className="w-6 h-6 transform rotate-90" />
                </button>
            </form>
        </div>
    );
}
