import ContentLayout from "./(content)/layout";
import NotFoundWindow, { metadata } from "./(content)/not-found";

export { metadata };

export default function NotFound() {
  return <ContentLayout><NotFoundWindow /></ContentLayout>;
}
