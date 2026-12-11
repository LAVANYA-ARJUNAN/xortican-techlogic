import { BookOpen } from 'lucide-react';
import PageHero from '../common/PageHero';
import BlogHeroImg from '../../assets/strategy/blog-hero.jpg';
import { HeroReveal } from '../animations/Reveal';

const BlogHero = ({ onExploreArticles, featuredSlug }) => {
  return (
    <PageHero
      eyebrow="Engineering Insights & Tech"
      titlePrefix="Insights, Ideas &"
      titleAccent="Innovation"
      description="Discover insights, ideas and the latest innovations in engineering, technology and digital solutions."
      primaryCta={{
        label: 'Explore Articles',
        onClick: onExploreArticles,
      }}
      secondaryCta={{
        label: 'Featured Article',
        to: featuredSlug ? `/blog/${featuredSlug}` : '/contact',
      }}
      image={BlogHeroImg}
      imageAlt="Xortican Engineering Blog Insights"
      visualBadge={{
        label: 'Architecture, AI & Product Notes',
        tag: 'Editorial Hub',
        icon: BookOpen,
      }}
    />
  );
};

export default BlogHero;
