import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { subServicesContent } from '../data/servicesData';
import { methodsContent } from '../data/methodsData';
import { PROJECTS } from '../data/portfolioData';
import { blogArticles } from '../data/blogData';
import { technologiesBySlug, techCategoriesById } from '../data/technologiesData';

const SITE_NAME = 'Xortican Techlogic';
const DEFAULT_TITLE = `${SITE_NAME} | Web Development & Digital Solutions`;

const STATIC_PAGE_TITLES = {
  '/': DEFAULT_TITLE,
  '/about': `About Us | ${SITE_NAME}`,
  '/services': `Services | ${SITE_NAME}`,
  '/strategy': `Strategy | ${SITE_NAME}`,
  '/engineering': `Engineering | ${SITE_NAME}`,
  '/design': `Design | ${SITE_NAME}`,
  '/ai-and-data': `AI & Data | ${SITE_NAME}`,
  '/solutions': `Solutions | ${SITE_NAME}`,
  '/portfolio': `Portfolio | ${SITE_NAME}`,
  '/technologies': `Technologies | ${SITE_NAME}`,
  '/career': `Careers | ${SITE_NAME}`,
  '/careers': `Careers | ${SITE_NAME}`,
  '/apply': `Career Application | ${SITE_NAME}`,
  '/blog': `Blog | ${SITE_NAME}`,
  '/contact': `Contact Us | ${SITE_NAME}`,
};

const resolvePageTitle = (pathname, search) => {
  const params = new URLSearchParams(search);

  if (pathname === '/technologies') {
    const techSlug = params.get('tech');
    if (techSlug && technologiesBySlug[techSlug]) {
      return `${technologiesBySlug[techSlug].name} | Technologies | ${SITE_NAME}`;
    }
    const categoryId = params.get('category');
    if (categoryId && techCategoriesById[categoryId]) {
      return `${techCategoriesById[categoryId].label} | Technologies | ${SITE_NAME}`;
    }
    return STATIC_PAGE_TITLES['/technologies'];
  }

  if (pathname === '/blog') {
    const blogCategory = params.get('category');
    if (blogCategory && blogCategory !== 'All Articles') {
      return `${blogCategory} | Blog | ${SITE_NAME}`;
    }
    return STATIC_PAGE_TITLES['/blog'];
  }

  if (pathname.startsWith('/services/')) {
    const slug = pathname.slice('/services/'.length);
    const service = subServicesContent[slug];
    return service ? `${service.title} | ${SITE_NAME}` : STATIC_PAGE_TITLES['/services'];
  }

  if (pathname.startsWith('/methods/')) {
    const slug = pathname.slice('/methods/'.length);
    const method = methodsContent[slug];
    return method ? `${method.title} | ${SITE_NAME}` : `Methods | ${SITE_NAME}`;
  }

  if (pathname === '/portfolio/institute-crm-erp-admin-panel/demo') {
    return `Institute CRM & ERP Admin Panel — Live Demo | ${SITE_NAME}`;
  }

  if (pathname.startsWith('/portfolio/')) {
    const slug = pathname.slice('/portfolio/'.length);
    const project = PROJECTS.find((item) => item.slug === slug);
    return project ? `${project.title} | Portfolio | ${SITE_NAME}` : STATIC_PAGE_TITLES['/portfolio'];
  }

  if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    const article = blogArticles.find((item) => item.slug === slug);
    return article ? `${article.title} | Blog | ${SITE_NAME}` : STATIC_PAGE_TITLES['/blog'];
  }

  return STATIC_PAGE_TITLES[pathname] || DEFAULT_TITLE;
};

const PageTitle = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    document.title = resolvePageTitle(pathname, search);
  }, [pathname, search]);

  return null;
};

export default PageTitle;
