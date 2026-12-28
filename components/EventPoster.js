import Image from "next/image";

const bannerImage = "photo-1511578314322-379afb476865";
function photo(id, width) {
  const fallback = "https://images.unsplash.com/" + bannerImage;
  let url;
  try {
    url = new URL(
      id?.startsWith("photo-") ? "https://images.unsplash.com/" + id : id,
    );
    if (url.protocol !== "https:") throw new Error();
  } catch {
    url = new URL(fallback);
  }
  if (url.hostname === "images.unsplash.com") {
    url.searchParams.set("w", width);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("q", "85");
  }
  return url.href;
}

// Posters may use external organizer URLs. Load those directly in the browser.
export default function EventPoster({image, className}) {
  return (
    <div className={className}>
      <div className="relative h-full w-full overflow-hidden">
        <Image src={photo(image, 900)} alt="" fill unoptimized
          className="object-cover" />
      </div>
    </div>
  );
}
