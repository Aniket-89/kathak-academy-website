import { getCollection } from 'astro:content';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export const getClasses = async () => (await getCollection('classes')).sort(byOrder);
export const getTestimonials = async () => (await getCollection('testimonials')).sort(byOrder);
export const getGallery = async () => (await getCollection('gallery')).sort(byOrder);
/** Published posts only, newest first. */
export const getPosts = async () =>
  (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const formatDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
