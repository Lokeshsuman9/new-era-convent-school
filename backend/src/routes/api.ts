import { Router } from 'express';
import { login, getMe } from '../controllers/authController';
import { uploadMiddleware, processUpload } from '../services/mediaService';
import {
  protect,
  restrictTo,
  hasPermission,
} from '../middlewares/auth';
import {
  getAllNews,
  getNewsBySlug,
  createNews,
  updateNews,
  deleteNews,
  getAllEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  getAllNotices,
  createNotice,
  deleteNotice,
  getAllDownloads,
  createDownload,
  incrementDownloadCounter,
  deleteDownload,
  getAllFaculty,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  getLeadership,
  createLeadership,
  submitEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  getSettings,
  updateSettings,
  getGallery,
  createGalleryItem,
  deleteGalleryItem,
  getFacilities,
  createFacility,
  updateFacility,
  deleteFacility,
  getInfrastructure,
  createInfrastructure,
  getCareers,
  getAdminCareers,
  createCareer,
  submitApplication,
  getApplications,
  getHomepageSections,
  updateHomepageSection,
  getAllPages,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage,
  getAdminStats,
} from '../controllers/cmsController';

const router = Router();

// -------------------------------------------------------------
// AUTH ROUTES
// -------------------------------------------------------------
router.post('/auth/login', login);
router.get('/auth/me', protect, getMe);

// -------------------------------------------------------------
// PUBLIC VISITOR ROUTES
// -------------------------------------------------------------
router.get('/cms/homepage', getHomepageSections);
router.get('/cms/settings', getSettings);
router.get('/cms/news', getAllNews);
router.get('/cms/news/s/:slug', getNewsBySlug);
router.get('/cms/events', getAllEvents);
router.get('/cms/notices', getAllNotices);
router.get('/cms/downloads', getAllDownloads);
router.post('/cms/downloads/:id/increment', incrementDownloadCounter);
router.get('/cms/faculty', getAllFaculty);
router.get('/cms/leadership', getLeadership);
router.get('/cms/gallery', getGallery);
router.get('/cms/facilities', getFacilities);
router.get('/cms/infrastructure', getInfrastructure);
router.get('/cms/careers', getCareers);
router.post('/cms/careers/apply', submitApplication);
router.post('/cms/enquiries/submit', submitEnquiry);
router.get('/cms/pages', getAllPages);
router.get('/cms/pages/s/:slug', getPageBySlug);

// -------------------------------------------------------------
// SECURED ADMIN CMS ROUTES
// -------------------------------------------------------------
router.use(protect); // All routes below require auth

// Media upload route
router.post('/media/upload', uploadMiddleware.single('file'), processUpload);

// Dashboard stats
router.get('/cms/admin-stats', hasPermission('manage:all'), getAdminStats);

// Homepage Sections Edit
router.put('/cms/homepage/:sectionName', hasPermission('manage:settings'), updateHomepageSection);

// Settings Edit
router.put('/cms/settings', hasPermission('manage:settings'), updateSettings);

// Custom Dynamic Pages CRUD
router.post('/cms/pages', hasPermission('manage:settings'), createPage);
router.put('/cms/pages/:id', hasPermission('manage:settings'), updatePage);
router.delete('/cms/pages/:id', hasPermission('manage:settings'), deletePage);

// News CRUD (POST, PUT, DELETE)
router.post('/cms/news', hasPermission('manage:news'), createNews);
router.put('/cms/news/:id', hasPermission('manage:news'), updateNews);
router.delete('/cms/news/:id', hasPermission('manage:news'), deleteNews);

// Events CRUD
router.post('/cms/events', hasPermission('manage:events'), createEvent);
router.put('/cms/events/:id', hasPermission('manage:events'), updateEvent);
router.delete('/cms/events/:id', hasPermission('manage:events'), deleteEvent);

// Notices CRUD
router.post('/cms/notices', hasPermission('manage:notices'), createNotice);
router.delete('/cms/notices/:id', hasPermission('manage:notices'), deleteNotice);

// Faculty CRUD
router.post('/cms/faculty', hasPermission('manage:faculty'), createFaculty);
router.put('/cms/faculty/:id', hasPermission('manage:faculty'), updateFaculty);
router.delete('/cms/faculty/:id', hasPermission('manage:faculty'), deleteFaculty);

// Leadership CRUD
router.post('/cms/leadership', hasPermission('manage:faculty'), createLeadership);

// Downloads CRUD
router.post('/cms/downloads', hasPermission('manage:downloads'), createDownload);
router.delete('/cms/downloads/:id', hasPermission('manage:downloads'), deleteDownload);

// Gallery CRUD
router.post('/cms/gallery', hasPermission('manage:gallery'), createGalleryItem);
router.delete('/cms/gallery/:id', hasPermission('manage:gallery'), deleteGalleryItem);

// Facilities / Infrastructure CRUD
router.post('/cms/facilities', hasPermission('manage:settings'), createFacility);
router.put('/cms/facilities/:id', hasPermission('manage:settings'), updateFacility);
router.delete('/cms/facilities/:id', hasPermission('manage:settings'), deleteFacility);
router.post('/cms/infrastructure', hasPermission('manage:settings'), createInfrastructure);

// Careers CRUD
router.get('/cms/careers/admin', hasPermission('manage:careers'), getAdminCareers);
router.post('/cms/careers', hasPermission('manage:careers'), createCareer);
router.get('/cms/careers/applications', hasPermission('manage:careers'), getApplications);

// Enquiry list & updates
router.get('/cms/enquiries', hasPermission('view:enquiries'), getEnquiries);
router.put('/cms/enquiries/:id', hasPermission('view:enquiries'), updateEnquiryStatus);

export default router;
