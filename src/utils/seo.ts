export function updateSEO(title: string, description?: string) {
  document.title = title ? `${title} | WanderLuxe Travel` : "WanderLuxe | Discover Your Next Great Adventure";
  if (description) {
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", description);
  }
}
