import CategorySectionHeader from "./CategorySectionHeader";
import EditorialGrid2x2 from "./EditorialGrid2x2";

interface Author {
  name: string;
  role: string;
  bio: string;
  image?: string;
  email: string;
  twitter: string;
  facebook: string;
  instagram: string;
  substack?: string;
  medium?: string;
}

interface NewsData {
  slug: string;
  category: string;
  title: string;
  shortdescription: string;
  description: string;
  date: string;
  image?: string;
  imageAlt?: string;
  author: Author;
}

interface Props {
  data: NewsData[];
}

export default function TravelSectionWithSubscribe({ data }: Props) {
  const items = (data || []).filter(Boolean).slice(0, 4);
  if (items.length === 0) return null;
  return (
    <section className="mx-auto mt-8">
      <CategorySectionHeader title="Executive & Founder Profiles" />
      <div className="mt-8">
        <EditorialGrid2x2
          data={items}
        />
      </div>
    </section>
  );
}
