import CommentSection from "@/components/shared/CommentSection";
import PostAside from "@/components/shared/PostAside";
import { Button } from "@/components/ui/button";
import { Separator } from "@radix-ui/react-separator";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const PostDetail = () => {
  const { postSlug } = useParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [post, setPost] = useState(null);

  // console.log(post);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);

        const res = await fetch(`/api/post/getposts?slug=${postSlug}`);
        const data = await res.json();

        if (res.ok) {
          setPost(data.posts[0]);
          setLoading(false);
          setError(false);
        }
      } catch (error) {
        setError(true);
        setLoading(true);
      }
    };
    fetchPost();
  }, [postSlug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <img
          src="https://cdn-icons-png.flaticon.com/128/39/39979.png"
          alt="loading"
          className="w-20 animate-spin"
        />
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <article className="lg:col-span-8">
          <h1 className="text-3xl mt-10 p-3 text-center font-bold max-w-3xl mx-auto lg:text-4xl text-slate-700 dark:text-slate-200">
            {post && post.title}
          </h1>

          <Link
            to={`/search?category=${post && post.category}`}
            className="self-center mt-5 mx-13"
          >
            <Button variant="outline" className="border border-orange-600 dark:border-orange-600">
              {post && post.category}
            </Button>
          </Link>

          <img
            src={post && post.image}
            alt={post && post.title}
            className="mt-10 p-3 max-h-[500px] w-full object-cover rounded-3xl"
          />

          <div className="flex justify-between p-3 mx-auto w-full max-w-2xl text-xs">
            <span>{post && new Date(post.createdAt).toLocaleDateString()}</span>
            <span className="italic">
              {post && (post.content.length / 1000).toFixed(0)} mins read
            </span>
          </div>

          <Separator className="bg-slate-500" />

          <div
            className="max-w-3xl mx-auto w-full min-w-0 p-3 post-content"
            dangerouslySetInnerHTML={{
              __html:
                post && post.content
                  ? post.content
                      .replace(
                        /&nbsp;/g,
                        " ",
                      ) /* 1. Membersihkan spasi entitas HTML */
                      .replace(
                        /\u00A0/g,
                        " ",
                      ) /* 2. Membersihkan spasi Unicode (biang kerok utama) */
                      .replace(
                        /break-all/gi,
                        "normal",
                      ) /* 3. Menghapus inline-style nakal dari Quill */
                  : "",
            }}
          ></div>
          <div className="max-w-3xl mx-auto mt-10 pt-8 border-t">
            <div className="flex items-center gap-4">
              <img
                src={post?.userId?.profilePicture}
                alt={post?.userId?.username}
                className="w-14 h-14 rounded-full object-cover"
              />

              <div>
                <p className="text-sm text-slate-500 uppercase tracking-wide">
                  Ditulis oleh
                </p>

                <h3 className="text-lg font-semibold">
                  {post?.userId?.username}
                </h3>
              </div>
            </div>
          </div>
          <CommentSection postId={post._id} />
        </article>
        <aside className="lg:col-span-4">
          <PostAside />
        </aside>
      </div>
    </main>
  );
};

export default PostDetail;
