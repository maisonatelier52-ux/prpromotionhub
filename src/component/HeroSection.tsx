import HeroArticle from "./HeroArticle";
import LatestNewsList from "./LatestNewsList";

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
  slug?:string;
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



export default function HeroSection({ data }: Props) {
  if (!data || data.length === 0) return null;
  const heroItems = data.slice(0, 4).filter(Boolean);
  const latestItems = data.slice(4, 14).filter(Boolean);
  return (
    <section className="mx-auto  mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2">
          <HeroArticle data={heroItems} />
        </div>

        <div className="lg:col-span-1">
          <LatestNewsList data={latestItems} />
        </div>
      </div>
    </section>
  );
}
