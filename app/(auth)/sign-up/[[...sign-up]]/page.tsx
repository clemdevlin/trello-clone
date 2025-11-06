import { SignUp } from "@clerk/nextjs";

export default function Page() {
  // 1. **Replace 'YOUR_IMAGE_URL'** with the actual link to your image (e.g., from a CDN)
  // OR
  // 2. If you put the image in your public folder as 'plana-bg.jpg', use the path: '/plana-bg.jpg'
  const imageUrl = "/bg.png";

  return (
    <div
      className="relative flex items-center justify-center h-screen"
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover", // Ensures the image covers the entire div
        backgroundPosition: "center", // Centers the image
        backgroundRepeat: "no-repeat", // Prevents tiling
      }}
    >
      <div className="absolute w-full h-full inset-0 bg-black/50 backdrop-blur-2xl" />
      <SignUp />
    </div>
  );
}
