import { createRouter, createWebHistory } from 'vue-router';
import { applySeo } from './utils/seo';

// const anotherRoutes: RouteRecordRaw[] = [
//   {
//     path: '/community/blog',
//     name: 'blog',
//     component: () =>
//       import(/* webpackChunkName: "blog" */ './views/BlogPage.vue'),
//   },
//   {
//     path: '/donate',
//     name: 'donate',
//     component: () =>
//       import(/* webpackChunkName: "donate" */ './views/DonatePage.vue'),
//   },
//   {
//     path: '/experience',
//     name: 'experience',
//     component: () =>
//       import(/* webpackChunkName: "experience" */ './views/ExperiencePage.vue'),
//   },
//   {
//     path: '/projects',
//     name: 'projects',
//     component: () =>
//       import(/* webpackChunkName: "projects" */ './views/ProjectsPage.vue'),
//   },
//   {
//     path: '/portofolio',
//     name: 'portofolio',
//     component: () =>
//       import(/* webpackChunkName: "portofolio" */ './views/PortofolioPage.vue'),
//   },
//   {
//     path: '/favorite-audio',
//     name: 'favorite-audio',
//     component: () =>
//       import(
//           /* webpackChunkName: "favorite-audio" */ './views/FavoriteAudio.vue'
//       ),
//   },
//   {
//     path: '/about',
//     name: 'about',
//     component: () =>
//       import(/* webpackChunkName: "about" */ './views/AboutPage.vue'),
//   },
//   {
//     path: '/community/speaking',
//     name: 'speaking',
//     component: () =>
//       import(/* webpackChunkName: "speakers" */ './views/SpeakingHistoryPage.vue'),
//   },
//   {
//     path: '/community',
//     name: 'community',
//     component: () =>
//       import(/* webpackChunkName: "community" */ './views/CommunityPage.vue'),
//   },
// ];

const homeRoute = [
  {
    path: '/',
    name: 'home',
    meta: { title: 'Home', description: 'Bervianto Leo Pratama is a Software Engineer specializing in backend development, cloud architecture, DevSecOps, system migration and modernisation. AWS Community Builder, HashiCorp Ambassador and IBM Champion.' },
    component: () =>
      import(/* webpackChunkName: "home" */ './views/HomePage.vue'),
  },
  {
    path: '/certification',
    name: 'certification',
    meta: { title: 'Certifications', description: 'Professional certifications and badges earned by Bervianto Leo Pratama in cloud, DevOps and software engineering.' },
    component: () =>
      import(/* webpackChunkName: "certification" */ './views/CertificationPage.vue'),
  },
  {
    path: '/songs',
    name: 'songs',
    meta: { title: 'Songs Recommendation', description: 'Song recommendations on Spotify and YouTube curated by Bervianto Leo Pratama.' },
    component: () =>
      import(/* webpackChunkName: "songs" */ './views/SongsPage.vue'),
  },
]

const allRoute = homeRoute;

const router = createRouter({
  history: createWebHistory(),
  routes: allRoute,
});
// Keep old hash-style links (e.g. /#/certification) working.
router.beforeEach((to) => {
  if (to.path === '/' && to.hash.startsWith('#/')) {
    return to.hash.slice(1);
  }
});
router.afterEach((to) => {
  const meta = to.meta as { title?: string; description?: string };
  if (meta.title && meta.description) {
    applySeo(to.path, { title: meta.title, description: meta.description });
  }
});
export default router;


