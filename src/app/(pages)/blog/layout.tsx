// "use client"
// import SideNav from "@/components/navbar/SideNav";
// import RightAside from "@/components/RightAside";
// import React from "react";

// export default function BlogLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="px-2 py-2 md:p-4 lg:p-6">
//       <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-4">
//         <aside className="hidden md:block relative">
//           <SideNav />
//         </aside>

//         <main className="min-h-screen bg-lightWhite text-gray-800">
//           <div className="md:py-2 py-0">{children}</div>
//         </main>
//         <RightAside />

//       </div>
//     </div>
//   );
// }
const BlogLayout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default BlogLayout;
