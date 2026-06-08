import { create } from 'zustand';
import {
  initialAlbums,
  initialEvents,
  initialNews,
  initialGallery,
  initialMerchandise,
  initialDonations,
  initialUsers,
  initialTestimonials
} from '../data/mockData';

export const useCMSStore = create((set) => ({
  music: initialAlbums,
  events: initialEvents,
  news: initialNews,
  gallery: initialGallery,
  merchandise: initialMerchandise,
  donations: initialDonations,
  users: initialUsers,
  testimonials: initialTestimonials,

  // Testimonials CRUD
  addTestimonial: (item) => set((state) => ({
    testimonials: [...state.testimonials, { id: `test-${Date.now()}`, ...item }]
  })),
  deleteTestimonial: (id) => set((state) => ({
    testimonials: state.testimonials.filter((t) => t.id !== id)
  })),

  // Music CRUD
  addMusic: (item) => set((state) => ({
    music: [
      {
        id: `alb-${Date.now()}`,
        ...item,
        tracks: item.tracks || []
      },
      ...state.music
    ]
  })),
  editMusic: (id, updatedItem) => set((state) => ({
    music: state.music.map((item) => item.id === id ? { ...item, ...updatedItem } : item)
  })),
  deleteMusic: (id) => set((state) => ({
    music: state.music.filter((item) => item.id !== id)
  })),

  // Events CRUD
  addEvent: (item) => set((state) => ({
    events: [
      {
        id: `evt-${Date.now()}`,
        ...item,
        status: item.status || "Upcoming"
      },
      ...state.events
    ]
  })),
  editEvent: (id, updatedItem) => set((state) => ({
    events: state.events.map((item) => item.id === id ? { ...item, ...updatedItem } : item)
  })),
  deleteEvent: (id) => set((state) => ({
    events: state.events.filter((item) => item.id !== id)
  })),

  // News CRUD
  addNews: (item) => set((state) => ({
    news: [
      {
        id: `news-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        ...item,
        relatedPosts: item.relatedPosts || []
      },
      ...state.news
    ]
  })),
  editNews: (id, updatedItem) => set((state) => ({
    news: state.news.map((item) => item.id === id ? { ...item, ...updatedItem } : item)
  })),
  deleteNews: (id) => set((state) => ({
    news: state.news.filter((item) => item.id !== id)
  })),

  // Gallery CRUD
  addGalleryItem: (item) => set((state) => ({
    gallery: [
      {
        id: `gal-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        ...item
      },
      ...state.gallery
    ]
  })),
  deleteGalleryItem: (id) => set((state) => ({
    gallery: state.gallery.filter((item) => item.id !== id)
  })),

  // Merchandise CRUD
  addMerchandise: (item) => set((state) => ({
    merchandise: [
      {
        id: `merch-${Date.now()}`,
        ...item,
        price: parseFloat(item.price) || 0,
        stock: parseInt(item.stock) || 0,
        sizes: item.sizes || ["One Size"]
      },
      ...state.merchandise
    ]
  })),
  editMerchandise: (id, updatedItem) => set((state) => ({
    merchandise: state.merchandise.map((item) => item.id === id ? {
      ...item,
      ...updatedItem,
      price: parseFloat(updatedItem.price) || 0,
      stock: parseInt(updatedItem.stock) || 0
    } : item)
  })),
  deleteMerchandise: (id) => set((state) => ({
    merchandise: state.merchandise.filter((item) => item.id !== id)
  })),

  // Donations CRUD (adding records from the Donate page)
  addDonation: (donation) => set((state) => ({
    donations: [
      {
        id: `don-${Date.now()}`,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        ...donation
      },
      ...state.donations
    ]
  })),

  // User Manager CRUD
  addUser: (user) => set((state) => ({
    users: [...state.users, { id: `usr-${Date.now()}`, ...user }]
  })),
  deleteUser: (id) => set((state) => ({
    users: state.users.filter((u) => u.id !== id)
  })),
  editUserRole: (id, role) => set((state) => ({
    users: state.users.map((u) => u.id === id ? { ...u, role } : u)
  }))
}));
