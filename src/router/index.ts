import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'site-selection',
            component: () => import('@/pages/SiteSelectionPage.vue'),
        },
        {
            path: '/site/:siteId',
            name: 'site-dashboard',
            component: () => import('@/pages/SiteDashboardPage.vue'),
            props: true,
        },
    ],
})

export default router
